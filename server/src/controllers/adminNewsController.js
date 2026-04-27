import { validationResult } from "express-validator";
import { query } from "../config/db.js";
import { slugify } from "../utils/slugify.js";

const buildImagePath = (file) => (file ? `/uploads/news/${file.filename}` : null);

export const listNewsAdmin = async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page || 1), 1);
    const limit = Math.min(Math.max(Number(req.query.limit || 10), 1), 50);
    const search = (req.query.search || "").trim();
    const offset = (page - 1) * limit;

    const whereSearch = search ? "WHERE title LIKE ? OR content LIKE ?" : "";
    const params = search ? [`%${search}%`, `%${search}%`] : [];

    const totalRows = await query(`SELECT COUNT(*) AS total FROM news ${whereSearch}`, params);
    const rows = await query(
      `SELECT id, title, slug, excerpt, content, image_url, author, is_published, published_at, created_at, updated_at
       FROM news
       ${whereSearch}
       ORDER BY created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({
      data: rows,
      pagination: {
        page,
        limit,
        total: Number(totalRows[0].total),
        totalPages: Math.ceil(Number(totalRows[0].total) / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

export const createNews = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Validasi gagal.", errors: errors.array() });
    }
    const { title, excerpt, content, author, is_published } = req.body;
    const slugBase = slugify(title);
    const imagePath = buildImagePath(req.file);

    const existed = await query("SELECT id FROM news WHERE slug = ? LIMIT 1", [slugBase]);
    const slug = existed.length ? `${slugBase}-${Date.now()}` : slugBase;

    await query(
      `INSERT INTO news (title, slug, excerpt, content, author, image_url, is_published, published_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title,
        slug,
        excerpt,
        content,
        author || "Admin",
        imagePath,
        Number(is_published) ? 1 : 0,
        Number(is_published) ? new Date() : null
      ]
    );

    res.status(201).json({ message: "Berita berhasil dibuat." });
  } catch (error) {
    next(error);
  }
};

export const updateNews = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Validasi gagal.", errors: errors.array() });
    }
    const id = Number(req.params.id);
    const { title, excerpt, content, author, is_published } = req.body;
    const slug = slugify(title);
    const imagePath = buildImagePath(req.file);

    const existing = await query("SELECT id, image_url FROM news WHERE id = ? LIMIT 1", [id]);
    if (!existing.length) return res.status(404).json({ message: "Berita tidak ditemukan." });

    await query(
      `UPDATE news
       SET title = ?, slug = ?, excerpt = ?, content = ?, author = ?, image_url = COALESCE(?, image_url),
           is_published = ?, published_at = CASE WHEN ? = 1 THEN COALESCE(published_at, NOW()) ELSE NULL END
       WHERE id = ?`,
      [
        title,
        `${slug}-${id}`,
        excerpt,
        content,
        author || "Admin",
        imagePath,
        Number(is_published) ? 1 : 0,
        Number(is_published) ? 1 : 0,
        id
      ]
    );

    res.json({ message: "Berita berhasil diperbarui." });
  } catch (error) {
    next(error);
  }
};

export const deleteNews = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const result = await query("DELETE FROM news WHERE id = ?", [id]);
    if (!result.affectedRows) return res.status(404).json({ message: "Berita tidak ditemukan." });
    res.json({ message: "Berita berhasil dihapus." });
  } catch (error) {
    next(error);
  }
};

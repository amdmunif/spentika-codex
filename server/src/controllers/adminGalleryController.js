import { validationResult } from "express-validator";
import { query } from "../config/db.js";

const buildImagePath = (file) => (file ? `/uploads/gallery/${file.filename}` : null);

export const listGalleryAdmin = async (_req, res, next) => {
  try {
    const rows = await query(
      `SELECT id, title, description, image_url, category, created_at, updated_at
       FROM gallery ORDER BY created_at DESC`
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

export const createGallery = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Validasi gagal.", errors: errors.array() });
    }
    const { title, description, category } = req.body;
    const imagePath = buildImagePath(req.file);
    if (!imagePath) return res.status(400).json({ message: "Gambar wajib diunggah." });

    await query(
      "INSERT INTO gallery (title, description, image_url, category) VALUES (?, ?, ?, ?)",
      [title, description || null, imagePath, category || "Kegiatan"]
    );
    res.status(201).json({ message: "Item galeri berhasil ditambahkan." });
  } catch (error) {
    next(error);
  }
};

export const updateGallery = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Validasi gagal.", errors: errors.array() });
    }
    const id = Number(req.params.id);
    const { title, description, category } = req.body;
    const imagePath = buildImagePath(req.file);

    const existing = await query("SELECT id FROM gallery WHERE id = ? LIMIT 1", [id]);
    if (!existing.length) return res.status(404).json({ message: "Item galeri tidak ditemukan." });

    await query(
      `UPDATE gallery
       SET title = ?, description = ?, category = ?, image_url = COALESCE(?, image_url)
       WHERE id = ?`,
      [title, description || null, category || "Kegiatan", imagePath, id]
    );
    res.json({ message: "Item galeri berhasil diperbarui." });
  } catch (error) {
    next(error);
  }
};

export const deleteGallery = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const result = await query("DELETE FROM gallery WHERE id = ?", [id]);
    if (!result.affectedRows) {
      return res.status(404).json({ message: "Item galeri tidak ditemukan." });
    }
    res.json({ message: "Item galeri berhasil dihapus." });
  } catch (error) {
    next(error);
  }
};

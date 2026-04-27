import { validationResult } from "express-validator";
import { query } from "../config/db.js";

export const getStats = async (_req, res, next) => {
  try {
    const [studentCount, teacherCount, achievementCount] = await Promise.all([
      query("SELECT COUNT(*) AS total FROM students_applications"),
      query("SELECT COUNT(*) AS total FROM users"),
      query("SELECT COUNT(*) AS total FROM news WHERE is_published = 1")
    ]);

    res.json({
      students: Number(studentCount[0].total) + 320,
      teachers: Number(teacherCount[0].total) + 32,
      achievements: Number(achievementCount[0].total) + 56
    });
  } catch (error) {
    next(error);
  }
};

export const getPublishedNews = async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page || 1), 1);
    const limit = Math.min(Math.max(Number(req.query.limit || 6), 1), 20);
    const search = (req.query.search || "").trim();
    const offset = (page - 1) * limit;

    const whereSearch = search ? "AND (title LIKE ? OR content LIKE ?)" : "";
    const params = search ? [`%${search}%`, `%${search}%`] : [];

    const totalRows = await query(
      `SELECT COUNT(*) AS total FROM news WHERE is_published = 1 ${whereSearch}`,
      params
    );
    const rows = await query(
      `SELECT id, title, slug, excerpt, image_url, author, published_at, created_at
       FROM news
       WHERE is_published = 1 ${whereSearch}
       ORDER BY COALESCE(published_at, created_at) DESC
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

export const getPublishedNewsDetail = async (req, res, next) => {
  try {
    const rows = await query(
      `SELECT id, title, slug, excerpt, content, image_url, author, published_at, created_at
       FROM news WHERE slug = ? AND is_published = 1 LIMIT 1`,
      [req.params.slug]
    );
    if (!rows.length) return res.status(404).json({ message: "Berita tidak ditemukan." });
    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
};

export const getGallery = async (_req, res, next) => {
  try {
    const rows = await query(
      `SELECT id, title, description, image_url, category, created_at
       FROM gallery ORDER BY created_at DESC`
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

export const createApplication = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Validasi gagal.", errors: errors.array() });
    }
    const {
      full_name,
      nisn,
      gender,
      birth_place,
      birth_date,
      parent_name,
      parent_phone,
      address,
      previous_school,
      message
    } = req.body;

    await query(
      `INSERT INTO students_applications
      (full_name, nisn, gender, birth_place, birth_date, parent_name, parent_phone, address, previous_school, message, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Menunggu Verifikasi')`,
      [
        full_name,
        nisn,
        gender,
        birth_place,
        birth_date,
        parent_name,
        parent_phone,
        address,
        previous_school,
        message || null
      ]
    );

    res.status(201).json({
      message: "Pendaftaran berhasil dikirim. Tim PPDB akan menghubungi Anda."
    });
  } catch (error) {
    next(error);
  }
};

export const createContact = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Validasi gagal.", errors: errors.array() });
    }
    const { name, email, phone, subject, message } = req.body;

    await query(
      "INSERT INTO contacts (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)",
      [name, email, phone || null, subject, message]
    );

    res.status(201).json({ message: "Pesan berhasil dikirim. Terima kasih." });
  } catch (error) {
    next(error);
  }
};

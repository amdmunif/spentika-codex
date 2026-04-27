import { query } from "../config/db.js";

export const listContacts = async (_req, res, next) => {
  try {
    const rows = await query(
      "SELECT id, name, email, phone, subject, message, is_read, created_at, updated_at FROM contacts ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

export const markContactAsRead = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    await query("UPDATE contacts SET is_read = 1 WHERE id = ?", [id]);
    res.json({ message: "Pesan ditandai telah dibaca." });
  } catch (error) {
    next(error);
  }
};

export const deleteContact = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const result = await query("DELETE FROM contacts WHERE id = ?", [id]);
    if (!result.affectedRows) return res.status(404).json({ message: "Pesan tidak ditemukan." });
    res.json({ message: "Pesan berhasil dihapus." });
  } catch (error) {
    next(error);
  }
};

import { query } from "../config/db.js";

export const listApplications = async (_req, res, next) => {
  try {
    const rows = await query(
      `SELECT id, full_name, nisn, gender, birth_place, birth_date, parent_name, parent_phone,
              address, previous_school, status, message, created_at, updated_at
       FROM students_applications ORDER BY created_at DESC`
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

export const updateApplicationStatus = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;
    await query("UPDATE students_applications SET status = ? WHERE id = ?", [status, id]);
    res.json({ message: "Status pendaftaran diperbarui." });
  } catch (error) {
    next(error);
  }
};

export const deleteApplication = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const result = await query("DELETE FROM students_applications WHERE id = ?", [id]);
    if (!result.affectedRows) {
      return res.status(404).json({ message: "Data pendaftaran tidak ditemukan." });
    }
    res.json({ message: "Data pendaftaran berhasil dihapus." });
  } catch (error) {
    next(error);
  }
};

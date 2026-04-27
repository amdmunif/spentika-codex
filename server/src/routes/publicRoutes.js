import { Router } from "express";
import { body } from "express-validator";
import {
  createApplication,
  createContact,
  getGallery,
  getPublishedNews,
  getPublishedNewsDetail,
  getStats
} from "../controllers/publicController.js";

const router = Router();

router.get("/stats", getStats);
router.get("/news", getPublishedNews);
router.get("/news/:slug", getPublishedNewsDetail);
router.get("/gallery", getGallery);

router.post(
  "/applications",
  [
    body("full_name").notEmpty().withMessage("Nama lengkap wajib diisi."),
    body("nisn").notEmpty().withMessage("NISN wajib diisi."),
    body("gender").isIn(["Laki-laki", "Perempuan"]).withMessage("Jenis kelamin tidak valid."),
    body("birth_place").notEmpty().withMessage("Tempat lahir wajib diisi."),
    body("birth_date").isISO8601().withMessage("Tanggal lahir tidak valid."),
    body("parent_name").notEmpty().withMessage("Nama orang tua wajib diisi."),
    body("parent_phone").notEmpty().withMessage("Nomor telepon orang tua wajib diisi."),
    body("address").notEmpty().withMessage("Alamat wajib diisi."),
    body("previous_school").notEmpty().withMessage("Asal sekolah wajib diisi.")
  ],
  createApplication
);

router.post(
  "/contacts",
  [
    body("name").notEmpty().withMessage("Nama wajib diisi."),
    body("email").isEmail().withMessage("Email tidak valid."),
    body("subject").notEmpty().withMessage("Subjek wajib diisi."),
    body("message").notEmpty().withMessage("Pesan wajib diisi.")
  ],
  createContact
);

export default router;

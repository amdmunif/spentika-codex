import { Router } from "express";
import { body } from "express-validator";
import {
  createNews,
  deleteNews,
  listNewsAdmin,
  updateNews
} from "../controllers/adminNewsController.js";
import {
  createGallery,
  deleteGallery,
  listGalleryAdmin,
  updateGallery
} from "../controllers/adminGalleryController.js";
import {
  deleteApplication,
  listApplications,
  updateApplicationStatus
} from "../controllers/adminApplicationController.js";
import {
  deleteContact,
  listContacts,
  markContactAsRead
} from "../controllers/adminContactController.js";
import { requireAuth } from "../middleware/auth.js";
import { uploadImage } from "../middleware/upload.js";

const router = Router();

router.use(requireAuth);

router.get("/news", listNewsAdmin);
router.post(
  "/news",
  uploadImage("news").single("image"),
  [
    body("title").notEmpty().withMessage("Judul wajib diisi."),
    body("excerpt").notEmpty().withMessage("Ringkasan wajib diisi."),
    body("content").notEmpty().withMessage("Konten wajib diisi.")
  ],
  createNews
);
router.put(
  "/news/:id",
  uploadImage("news").single("image"),
  [
    body("title").notEmpty().withMessage("Judul wajib diisi."),
    body("excerpt").notEmpty().withMessage("Ringkasan wajib diisi."),
    body("content").notEmpty().withMessage("Konten wajib diisi.")
  ],
  updateNews
);
router.delete("/news/:id", deleteNews);

router.get("/gallery", listGalleryAdmin);
router.post(
  "/gallery",
  uploadImage("gallery").single("image"),
  [body("title").notEmpty().withMessage("Judul wajib diisi.")],
  createGallery
);
router.put(
  "/gallery/:id",
  uploadImage("gallery").single("image"),
  [body("title").notEmpty().withMessage("Judul wajib diisi.")],
  updateGallery
);
router.delete("/gallery/:id", deleteGallery);

router.get("/applications", listApplications);
router.patch("/applications/:id/status", updateApplicationStatus);
router.delete("/applications/:id", deleteApplication);

router.get("/contacts", listContacts);
router.patch("/contacts/:id/read", markContactAsRead);
router.delete("/contacts/:id", deleteContact);

export default router;

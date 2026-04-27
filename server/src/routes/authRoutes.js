import { Router } from "express";
import { body } from "express-validator";
import { loginAdmin } from "../controllers/authController.js";

const router = Router();

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Email tidak valid."),
    body("password").isLength({ min: 6 }).withMessage("Password minimal 6 karakter.")
  ],
  loginAdmin
);

export default router;

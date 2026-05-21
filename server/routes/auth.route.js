import express from "express";
import {
  register,
  login,
  adminLogin,
  logout,
  me,
  forgotPassword,
  verifyOtp,
  resetPassword,
} from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import { uploadProfilePhoto } from "../middlewares/upload.middleware.js";

const router = express.Router();

// Public
router.post("/register", uploadProfilePhoto, register);
router.post("/login", login);
router.post("/admin-login", adminLogin);
router.post("/forgot-password", forgotPassword);
router.post("/verify-otp", verifyOtp);
router.post("/reset-password", resetPassword);

// Protected
router.get("/me", authMiddleware, me);
router.post("/logout", authMiddleware, logout);

export default router;

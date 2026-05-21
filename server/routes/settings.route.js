import express from "express";
import {
  getPublicSettings,
  getAdminSettings,
  updateSettings,
} from "../controllers/settings.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminAuthMiddleware from "../middlewares/adminAuth.middleware.js";
import upload from "../configs/multer.config.js";

const router = express.Router();

// Public — used by the client on first load
router.get("/public", getPublicSettings);

// Admin
router.get("/admin", authMiddleware, adminAuthMiddleware, getAdminSettings);
router.put(
  "/admin",
  authMiddleware,
  adminAuthMiddleware,
  upload.fields([
    { name: "logo", maxCount: 1 },
    { name: "favicon", maxCount: 1 },
  ]),
  updateSettings,
);

export default router;

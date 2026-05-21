import express from "express";
import {
  listAllImages,
  getImageDetails,
  deleteImageAsAdmin,
  disableUserForViolation,
} from "../controllers/moderation.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminAuthMiddleware from "../middlewares/adminAuth.middleware.js";

const router = express.Router();

router.use(authMiddleware, adminAuthMiddleware);

router.get("/images", listAllImages);
router.get("/images/:id", getImageDetails);
router.delete("/images/:id", deleteImageAsAdmin);
router.patch("/users/:id/disable", disableUserForViolation);

export default router;

import express from "express";
import {
  getAiConfig,
  updateAiConfig,
} from "../controllers/aiConfig.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminAuthMiddleware from "../middlewares/adminAuth.middleware.js";

const router = express.Router();

router.use(authMiddleware, adminAuthMiddleware);

router.get("/", getAiConfig);
router.put("/", updateAiConfig);

export default router;

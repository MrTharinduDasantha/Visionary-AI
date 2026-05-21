import express from "express";
import {
  createGeneration,
  getGeneration,
} from "../controllers/generation.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import creditCheck from "../middlewares/creditCheck.middleware.js";

const router = express.Router();

router.use(authMiddleware);

// Text-to-image
router.post("/", creditCheck("image"), createGeneration);
router.get("/:id", getGeneration);

export default router;

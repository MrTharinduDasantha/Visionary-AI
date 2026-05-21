import express from "express";
import {
  listHistory,
  getHistoryItem,
  clearHistory,
} from "../controllers/history.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", listHistory);
router.get("/:id", getHistoryItem);
router.delete("/", clearHistory);

export default router;

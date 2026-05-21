import express from "express";
import {
  getDashboardStats,
  getRevenueChart,
  getGenerationsChart,
  getTopUsers,
} from "../controllers/admin.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminAuthMiddleware from "../middlewares/adminAuth.middleware.js";

const router = express.Router();

router.use(authMiddleware, adminAuthMiddleware);

router.get("/dashboard", getDashboardStats);
router.get("/charts/revenue", getRevenueChart);
router.get("/charts/generations", getGenerationsChart);
router.get("/charts/top-users", getTopUsers);

export default router;

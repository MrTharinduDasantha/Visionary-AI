import express from "express";
import {
  listUsers,
  getUser,
  updateUser,
  toggleUserStatus,
  adjustUserCredits,
  getUserCreditHistory,
  getUserPayments,
  deleteUser,
} from "../controllers/adminUser.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminAuthMiddleware from "../middlewares/adminAuth.middleware.js";

const router = express.Router();

router.use(authMiddleware, adminAuthMiddleware);

router.get("/", listUsers);
router.get("/:id", getUser);
router.put("/:id", updateUser);
router.patch("/:id/status", toggleUserStatus);
router.post("/:id/credits", adjustUserCredits);
router.get("/:id/credit-history", getUserCreditHistory);
router.get("/:id/payments", getUserPayments);
router.delete("/:id", deleteUser);

export default router;

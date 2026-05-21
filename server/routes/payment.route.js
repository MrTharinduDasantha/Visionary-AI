import express from "express";
import {
  createCheckoutSession,
  verifyPayment,
  getMyPaymentHistory,
} from "../controllers/payment.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/checkout", createCheckoutSession);
router.get("/verify/:sessionId", verifyPayment);
router.get("/history", getMyPaymentHistory);

export default router;

import express from "express";
import {
  getBalance,
  getTransactions,
} from "../controllers/credit.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/balance", getBalance);
router.get("/transactions", getTransactions);

export default router;

import express from "express";
import {
  getPricingRules,
  updatePricingRules,
  listAllPackages,
  createPackage,
  updatePackage,
  deletePackage,
} from "../controllers/pricing.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminAuthMiddleware from "../middlewares/adminAuth.middleware.js";

const router = express.Router();

router.use(authMiddleware, adminAuthMiddleware);

// Pricing Rules
router.get("/rules", getPricingRules);
router.put("/rules", updatePricingRules);

// Credit Packages (admin CRUD)
router.get("/packages", listAllPackages);
router.post("/packages", createPackage);
router.put("/packages/:id", updatePackage);
router.delete("/packages/:id", deletePackage);

export default router;

// User-facing — list active credit packages for the pricing page.

import Package from "../models/package.model.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// GET /api/package — Returns all active packages sorted for display
// ────────────────────────────────────────────────────────────
export const listPackages = async (req, res, next) => {
  try {
    const packages = await Package.find({ isActive: true }).sort({
      displayOrder: 1,
      price: 1,
    });
    return successResponse(res, 200, "Packages fetched.", { packages });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// GET /api/package/:id — Get a single package (for checkout page)
// ────────────────────────────────────────────────────────────
export const getPackage = async (req, res, next) => {
  try {
    const pack = await Package.findOne({
      _id: req.params.id,
      isActive: true,
    });
    if (!pack) return errorResponse(res, 404, "Package not found.");
    return successResponse(res, 200, "Package fetched.", { package: pack });
  } catch (err) {
    next(err);
  }
};

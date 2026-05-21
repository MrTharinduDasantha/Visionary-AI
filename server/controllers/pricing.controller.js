// Admin manages pricing rules (singleton) AND credit packages (CRUD).

import PricingRules from "../models/pricingRules.model.js";
import Package from "../models/package.model.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ─── Pricing Rules (singleton) ──────────────────────────────

// GET /api/admin/pricing/rules
export const getPricingRules = async (req, res, next) => {
  try {
    const rules = await PricingRules.getSingleton();
    return successResponse(res, 200, "Pricing rules fetched.", { rules });
  } catch (err) {
    next(err);
  }
};

// PUT /api/admin/pricing/rules
export const updatePricingRules = async (req, res, next) => {
  try {
    const rules = await PricingRules.getSingleton();

    const fields = [
      "signupBonus",
      "costPerImage",
      "costPerEdit",
      "costPerUpscale",
      "costPerEnhance",
      "lowCreditThreshold",
    ];

    fields.forEach((f) => {
      if (req.body[f] !== undefined) {
        const num = Number(req.body[f]);
        if (Number.isFinite(num) && num >= 0) {
          rules[f] = num;
        }
      }
    });

    await rules.save();
    return successResponse(res, 200, "Pricing rules updated.", { rules });
  } catch (err) {
    next(err);
  }
};

// ─── Credit Packages (CRUD) ─────────────────────────────────

// GET /api/admin/pricing/packages
export const listAllPackages = async (req, res, next) => {
  try {
    const packages = await Package.find().sort({ displayOrder: 1, price: 1 });
    return successResponse(res, 200, "Packages fetched.", { packages });
  } catch (err) {
    next(err);
  }
};

// POST /api/admin/pricing/packages
export const createPackage = async (req, res, next) => {
  try {
    const {
      name,
      description,
      credits,
      price,
      currency,
      features,
      bestValue,
      isActive,
      displayOrder,
    } = req.body;

    if (!name || credits === undefined || price === undefined) {
      return errorResponse(res, 400, "Name, credits and price are required.");
    }

    const pack = await Package.create({
      name: name.trim(),
      description: description?.trim() || "",
      credits: Number(credits),
      price: Number(price),
      currency: currency?.toUpperCase() || "USD",
      features: Array.isArray(features) ? features : [],
      bestValue: Boolean(bestValue),
      isActive: isActive !== undefined ? Boolean(isActive) : true,
      displayOrder: Number(displayOrder) || 0,
    });

    return successResponse(res, 201, "Package created.", { package: pack });
  } catch (err) {
    next(err);
  }
};

// PUT /api/admin/pricing/packages/:id
export const updatePackage = async (req, res, next) => {
  try {
    const pack = await Package.findById(req.params.id);
    if (!pack) return errorResponse(res, 404, "Package not found.");

    const editable = [
      "name",
      "description",
      "credits",
      "price",
      "currency",
      "features",
      "bestValue",
      "isActive",
      "displayOrder",
    ];

    editable.forEach((field) => {
      if (req.body[field] !== undefined) {
        if (field === "name" || field === "description") {
          pack[field] = String(req.body[field]).trim();
        } else if (field === "currency") {
          pack.currency = String(req.body.currency).toUpperCase();
        } else if (field === "features") {
          pack.features = Array.isArray(req.body.features)
            ? req.body.features
            : [];
        } else if (field === "bestValue" || field === "isActive") {
          pack[field] = Boolean(req.body[field]);
        } else {
          pack[field] = Number(req.body[field]);
        }
      }
    });

    await pack.save();
    return successResponse(res, 200, "Package updated.", { package: pack });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/admin/pricing/packages/:id
export const deletePackage = async (req, res, next) => {
  try {
    const pack = await Package.findByIdAndDelete(req.params.id);
    if (!pack) return errorResponse(res, 404, "Package not found.");
    return successResponse(res, 200, "Package deleted.");
  } catch (err) {
    next(err);
  }
};

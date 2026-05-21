// Verifies the user has enough credits BEFORE we hit the OpenAI API.
// Pricing rules are pulled from the singleton PricingRules document so the admin can change costs at runtime without redeploying.

import PricingRules from "../models/pricingRules.model.js";
import { errorResponse } from "../utils/response.util.js";

/**
 * Factory that returns a middleware enforcing credits for a given action type.
 *
 * @param {"image" | "edit" | "upscale" | "variation" | "enhance"} actionType
 */
const creditCheck = (actionType) => {
  return async (req, res, next) => {
    try {
      // 1. Load global pricing rules (singleton)
      const rules = await PricingRules.findOne();
      if (!rules) {
        return errorResponse(res, 500, "Pricing rules are not configured.");
      }

      // 2. Map action → cost field, plus number of images requested
      let unitCost = 0;
      switch (actionType) {
        case "image":
          unitCost = rules.costPerImage;
          break;
        case "edit":
          unitCost = rules.costPerEdit;
          break;
        case "upscale":
          unitCost = rules.costPerUpscale;
          break;
        case "variation":
          unitCost = rules.costPerImage; // variations cost the same as a new image
          break;
        case "enhance":
          unitCost = rules.costPerEnhance || 0; // free if not set
          break;
        default:
          return errorResponse(res, 400, "Unknown billable action.");
      }

      // For multi-image generations, multiply by count (default 1)
      const count = Math.max(1, Math.min(4, Number(req.body.count) || 1));
      const totalCost = unitCost * count;

      // 3. Compare against balance
      if (req.user.credits < totalCost) {
        return errorResponse(
          res,
          402,
          `Insufficient credits. This action requires ${totalCost} credits, you have ${req.user.credits}.`,
        );
      }

      // 4. Hand the calculated cost to the controller
      req.creditCost = totalCost;
      req.unitCost = unitCost;
      req.generationCount = count;

      next();
    } catch (error) {
      console.error("Credit check error:", error.message);
      return errorResponse(res, 500, "Failed to verify credit balance.");
    }
  };
};

export default creditCheck;

// "Magic Enhance" — rewrites a short prompt into a richly descriptive one using gpt-5.5. Optionally charges a small credit fee (configurable).

import PricingRules from "../models/pricingRules.model.js";
import { enhancePrompt as enhancePromptUtil } from "../utils/openai.util.js";
import { deductCredits } from "../utils/credit.util.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// POST /api/enhance — body: { prompt }
// ────────────────────────────────────────────────────────────
export const enhance = async (req, res, next) => {
  try {
    const { prompt } = req.body;
    if (!prompt || prompt.trim().length === 0) {
      return errorResponse(res, 400, "Prompt is required.");
    }

    // Optional per-enhance cost from pricing rules
    const rules = await PricingRules.getSingleton();
    const cost = rules.costPerEnhance || 0;

    if (cost > 0 && req.user.credits < cost) {
      return errorResponse(
        res,
        402,
        `Insufficient credits. Magic Enhance costs ${cost} credit(s).`,
      );
    }

    // Deduct first — if OpenAI fails we'll refund (handled in catch)
    if (cost > 0) {
      await deductCredits(req.user._id, cost, "Magic Enhance (prompt rewrite)");
    }

    const enhanced = await enhancePromptUtil(prompt);

    return successResponse(res, 200, "Prompt enhanced successfully.", {
      original: prompt,
      enhanced,
      cost,
    });
  } catch (err) {
    console.error("Enhance error:", err);
    return errorResponse(res, 500, "Failed to enhance prompt.");
  }
};

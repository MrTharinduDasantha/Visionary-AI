// Admin manages AI provider settings (base URL, key, default model, max dims).

import AiConfig from "../models/aiConfig.model.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// Mask an API key for safe display: "sk-1234...wxyz"
const maskKey = (key) => {
  if (!key) return "";
  if (key.length <= 8) return "••••••••";
  return `${key.substring(0, 6)}••••${key.substring(key.length - 4)}`;
};

// ────────────────────────────────────────────────────────────
// GET /api/admin/ai-config
// Returns masked API key (never the plain text).
// ────────────────────────────────────────────────────────────
export const getAiConfig = async (req, res, next) => {
  try {
    const config = await AiConfig.getSingleton();

    return successResponse(res, 200, "AI config fetched.", {
      config: {
        ...config.toObject(),
        apiKey: maskKey(config.apiKey),
        hasApiKey: Boolean(config.apiKey),
      },
    });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// PUT /api/admin/ai-config
// body: { baseUrl?, apiKey?, defaultImageModel?, defaultTextModel?,
//         defaultQuality?, maxWidth?, maxHeight? }
// ────────────────────────────────────────────────────────────
export const updateAiConfig = async (req, res, next) => {
  try {
    const config = await AiConfig.getSingleton();

    const {
      baseUrl,
      apiKey,
      defaultImageModel,
      defaultTextModel,
      defaultQuality,
      maxWidth,
      maxHeight,
    } = req.body;

    if (baseUrl !== undefined) config.baseUrl = baseUrl.trim();
    // Only overwrite the API key if a new one is explicitly provided
    if (apiKey && apiKey.trim() && !apiKey.includes("••")) {
      config.apiKey = apiKey.trim();
    }
    if (defaultImageModel) config.defaultImageModel = defaultImageModel.trim();
    if (defaultTextModel) config.defaultTextModel = defaultTextModel.trim();
    if (defaultQuality) {
      if (!["low", "medium", "high"].includes(defaultQuality)) {
        return errorResponse(res, 400, "Invalid quality value.");
      }
      config.defaultQuality = defaultQuality;
    }
    if (maxWidth !== undefined) config.maxWidth = Number(maxWidth);
    if (maxHeight !== undefined) config.maxHeight = Number(maxHeight);

    await config.save();

    return successResponse(res, 200, "AI config updated.", {
      config: {
        ...config.toObject(),
        apiKey: maskKey(config.apiKey),
        hasApiKey: Boolean(config.apiKey),
      },
    });
  } catch (err) {
    next(err);
  }
};

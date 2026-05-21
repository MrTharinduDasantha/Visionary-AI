// Initializes the OpenAI SDK client used by:
//   • gpt-image-2  → text-to-image, variations, inpainting
//   • gpt-5.5      → prompt enhancement

import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
});

// Export default model names so controllers don't hardcode them
export const IMAGE_MODEL = process.env.OPENAI_IMAGE_MODEL || "gpt-image-2";
export const TEXT_MODEL = process.env.OPENAI_TEXT_MODEL || "gpt-5.5";

export default openai;

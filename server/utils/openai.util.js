// High-level wrappers around the OpenAI SDK for:
//   • text-to-image generation (gpt-image-2)
//   • image variations (gpt-image-2)
//   • inpainting (gpt-image-2)
//   • prompt enhancement (gpt-5.5)

import openai, { IMAGE_MODEL, TEXT_MODEL } from "../configs/openai.config.js";

/**
 * Generate one or more images from a text prompt.
 *
 * @param {object} params
 * @param {string} params.prompt
 * @param {"1024x1024" | "1024x1536" | "1536x1024"} params.size
 * @param {number} params.n           - number of variations (1–4)
 * @param {"high" | "medium" | "low"} params.quality
 * @returns {Promise<string[]>}       - array of base64 image data strings
 */
export const generateImage = async ({
  prompt,
  size = "1024x1024",
  n = 1,
  quality = "high",
}) => {
  const response = await openai.images.generate({
    model: IMAGE_MODEL,
    prompt,
    n,
    size,
    quality,
    response_format: "b64_json", // easier to forward to Cloudinary
  });

  // Return array of base64-encoded image strings
  return response.data.map((item) => item.b64_json);
};

/**
 * Generate stylistic variations of a source image.
 *
 * @param {Buffer} imageBuffer  - reference image
 * @param {number} n            - number of variations (1–4)
 * @param {string} size
 */
export const generateVariations = async (
  imageBuffer,
  n = 1,
  size = "1024x1024",
) => {
  // The OpenAI SDK accepts a File-like object
  const file = new File([imageBuffer], "reference.png", { type: "image/png" });

  const response = await openai.images.createVariation({
    model: IMAGE_MODEL,
    image: file,
    n,
    size,
    response_format: "b64_json",
  });

  return response.data.map((item) => item.b64_json);
};

/**
 * Inpainting — modify a masked region of an image using a new prompt.
 *
 * @param {Buffer} imageBuffer  - source image
 * @param {Buffer} maskBuffer   - mask (transparent = area to edit)
 * @param {string} prompt       - what to render in the masked area
 * @param {string} size
 */
export const inpaintImage = async ({
  imageBuffer,
  maskBuffer,
  prompt,
  size = "1024x1024",
}) => {
  const imageFile = new File([imageBuffer], "source.png", {
    type: "image/png",
  });
  const maskFile = new File([maskBuffer], "mask.png", { type: "image/png" });

  const response = await openai.images.edit({
    model: IMAGE_MODEL,
    image: imageFile,
    mask: maskFile,
    prompt,
    n: 1,
    size,
    response_format: "b64_json",
  });

  return response.data[0].b64_json;
};

/**
 * Magic Enhance — rewrites a short prompt into a richly descriptive one.
 */
export const enhancePrompt = async (rawPrompt) => {
  const systemMessage = `You are a world-class AI art prompt engineer.
    Rewrite the user's short prompt into a single richly descriptive, vivid,
    cinematic prompt suitable for a text-to-image model. Add details about
    subject, composition, lighting, mood, color palette, camera/lens, and style.
    Keep it under 80 words. Output ONLY the rewritten prompt, nothing else.`;

  const completion = await openai.chat.completions.create({
    model: TEXT_MODEL,
    messages: [
      { role: "system", content: systemMessage },
      { role: "user", content: rawPrompt },
    ],
    temperature: 0.85,
    max_tokens: 250,
  });

  return completion.choices[0].message.content.trim();
};

// Streams a generated image to the user as JPG or PNG.

import axios from "axios";
import Image from "../models/image.model.js";
import { toJpg, toPng } from "../utils/sharp.util.js";
import { errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// GET /api/download/:id?format=jpg|png
// ────────────────────────────────────────────────────────────
export const downloadImage = async (req, res, next) => {
  try {
    const format = (req.query.format || "png").toLowerCase();
    if (!["jpg", "jpeg", "png"].includes(format)) {
      return errorResponse(res, 400, "Format must be 'jpg' or 'png'.");
    }

    const image = await Image.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!image) return errorResponse(res, 404, "Image not found.");

    // Pull the original from Cloudinary
    const response = await axios.get(image.cloudinary.url, {
      responseType: "arraybuffer",
    });
    const originalBuffer = Buffer.from(response.data);

    // Convert with Sharp
    const isJpg = format === "jpg" || format === "jpeg";
    const outBuffer = isJpg
      ? await toJpg(originalBuffer)
      : await toPng(originalBuffer);
    const mime = isJpg ? "image/jpeg" : "image/png";
    const ext = isJpg ? "jpg" : "png";

    // Filename — safe, descriptive
    const safeName =
      (image.title || image.prompt || "visionary")
        .toString()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .substring(0, 40) || "visionary-image";

    const filename = `${safeName}-${image._id}.${ext}`;

    res.setHeader("Content-Type", mime);
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.setHeader("Content-Length", outBuffer.length);

    return res.status(200).send(outBuffer);
  } catch (err) {
    console.error("Download error:", err);
    return errorResponse(res, 500, "Failed to prepare download.");
  }
};

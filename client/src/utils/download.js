import { downloadAPI } from "../api/download.api";
import { toast } from "react-toastify";

/**
 * Download a generated image as JPG or PNG.
 *
 * @param {string} imageId
 * @param {"jpg" | "png"} format
 * @param {string} [filename]
 */
export const downloadImage = async (imageId, format = "png", filename) => {
  try {
    const response = await downloadAPI.download(imageId, format);

    // Build object URL from the blob
    const blob = new Blob([response.data], {
      type: format === "jpg" ? "image/jpeg" : "image/png",
    });
    const url = window.URL.createObjectURL(blob);

    // Programmatically trigger the download
    const link = document.createElement("a");
    link.href = url;
    link.download = filename || `visionary-${imageId}.${format}`;
    document.body.appendChild(link);
    link.click();
    link.remove();

    // Release the object URL
    setTimeout(() => window.URL.revokeObjectURL(url), 100);

    toast.success(`Downloaded as ${format.toUpperCase()}`);
  } catch (err) {
    console.error("Download error:", err);
    toast.error("Failed to download image.");
  }
};

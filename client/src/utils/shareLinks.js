// Build social share URLs + clipboard copy.
import { toast } from "react-toastify";

export const buildTwitterShare = (url, text = "") =>
  `https://twitter.com/intent/tweet?url=${encodeURIComponent(
    url,
  )}&text=${encodeURIComponent(text)}`;

export const buildFacebookShare = (url) =>
  `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;

export const buildLinkedInShare = (url, text = "") =>
  `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    url,
  )}&summary=${encodeURIComponent(text)}`;

export const buildPinterestShare = (url, image, description = "") =>
  `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
    url,
  )}&media=${encodeURIComponent(image)}&description=${encodeURIComponent(
    description,
  )}`;

export const buildWhatsAppShare = (url, text = "") =>
  `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;

// Copy any text to the clipboard
export const copyToClipboard = async (
  text,
  message = "Copied to clipboard",
) => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(message);
    return true;
  } catch {
    toast.error("Could not copy to clipboard.");
    return false;
  }
};

// Native Web Share when available, fallback to clipboard
export const nativeShare = async ({ title, text, url }) => {
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return true;
    } catch {
      return false;
    }
  }
  return copyToClipboard(url, "Link copied — share it anywhere!");
};

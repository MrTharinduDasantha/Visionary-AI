// Public + admin global platform settings.

import Settings from "../models/settings.model.js";
import {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinary.util.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// GET /api/settings/public
// Lightweight settings the client reads on first load.
// ────────────────────────────────────────────────────────────
export const getPublicSettings = async (req, res, next) => {
  try {
    const s = await Settings.getSingleton();
    return successResponse(res, 200, "Settings fetched.", {
      settings: {
        siteName: s.siteName,
        siteDescription: s.siteDescription,
        logo: s.logo,
        favicon: s.favicon,
        metaTags: s.metaTags,
        allowRegistration: s.allowRegistration,
        maintenanceMode: s.maintenanceMode,
      },
    });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// GET /api/admin/settings — full settings doc (admin view)
// ────────────────────────────────────────────────────────────
export const getAdminSettings = async (req, res, next) => {
  try {
    const settings = await Settings.getSingleton();
    return successResponse(res, 200, "Settings fetched.", { settings });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// PUT /api/admin/settings
// multipart: optional logo / favicon files + JSON fields.
// ────────────────────────────────────────────────────────────
export const updateSettings = async (req, res, next) => {
  try {
    const settings = await Settings.getSingleton();

    const {
      siteName,
      siteDescription,
      metaTitle,
      metaDescription,
      metaKeywords,
      allowRegistration,
      maintenanceMode,
    } = req.body;

    if (siteName !== undefined) settings.siteName = siteName.trim();
    if (siteDescription !== undefined)
      settings.siteDescription = siteDescription.trim();

    if (!settings.metaTags) settings.metaTags = {};
    if (metaTitle !== undefined) settings.metaTags.title = metaTitle.trim();
    if (metaDescription !== undefined)
      settings.metaTags.description = metaDescription.trim();
    if (metaKeywords !== undefined)
      settings.metaTags.keywords = metaKeywords.trim();

    if (allowRegistration !== undefined) {
      settings.allowRegistration =
        allowRegistration === true || allowRegistration === "true";
    }
    if (maintenanceMode !== undefined) {
      settings.maintenanceMode =
        maintenanceMode === true || maintenanceMode === "true";
    }

    // Optional logo upload
    if (req.files?.logo?.[0]) {
      if (settings.logo?.publicId) {
        await deleteFromCloudinary(settings.logo.publicId);
      }
      const uploaded = await uploadBufferToCloudinary(
        req.files.logo[0].buffer,
        "visionary/branding",
      );
      settings.logo = {
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
      };
    }

    // Optional favicon upload
    if (req.files?.favicon?.[0]) {
      if (settings.favicon?.publicId) {
        await deleteFromCloudinary(settings.favicon.publicId);
      }
      const uploaded = await uploadBufferToCloudinary(
        req.files.favicon[0].buffer,
        "visionary/branding",
      );
      settings.favicon = {
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
      };
    }

    await settings.save();
    return successResponse(res, 200, "Settings updated.", { settings });
  } catch (err) {
    next(err);
  }
};

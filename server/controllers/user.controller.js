// User profile, password change, account deletion.

import User from "../models/user.model.js";
import { hashPassword, comparePassword } from "../utils/password.util.js";
import {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinary.util.js";
import { successResponse, errorResponse } from "../utils/response.util.js";
import { clearAuthCookie } from "../utils/token.util.js";

// ────────────────────────────────────────────────────────────
// GET /api/user/profile
// ────────────────────────────────────────────────────────────
export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return errorResponse(res, 404, "User not found.");
    return successResponse(res, 200, "Profile fetched.", { user });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// PUT /api/user/profile  — multipart/form-data ({ name, profilePhoto? })
// ────────────────────────────────────────────────────────────
export const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return errorResponse(res, 404, "User not found.");

    // Update name if provided
    if (req.body.name) {
      user.name = req.body.name.trim();
    }

    // Replace profile photo if a new one was uploaded
    if (req.file) {
      // Delete the old one from Cloudinary
      if (user.profilePhoto?.publicId) {
        await deleteFromCloudinary(user.profilePhoto.publicId);
      }
      const uploaded = await uploadBufferToCloudinary(
        req.file.buffer,
        "visionary/profiles",
      );
      user.profilePhoto = {
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
      };
    }

    await user.save();

    return successResponse(res, 200, "Profile updated successfully.", { user });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// PUT /api/user/password  — body: { currentPassword, newPassword }
// ────────────────────────────────────────────────────────────
export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return errorResponse(
        res,
        400,
        "Both current and new password are required.",
      );
    }
    if (newPassword.length < 6) {
      return errorResponse(
        res,
        400,
        "New password must be at least 6 characters.",
      );
    }

    const user = await User.findById(req.user._id).select("+password");
    if (!user) return errorResponse(res, 404, "User not found.");

    const ok = await comparePassword(currentPassword, user.password);
    if (!ok) {
      return errorResponse(res, 401, "Current password is incorrect.");
    }

    user.password = await hashPassword(newPassword);
    await user.save();

    return successResponse(res, 200, "Password changed successfully.");
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// DELETE /api/user/account  — body: { password }
// Soft-locks the account by setting isActive = false.
// ────────────────────────────────────────────────────────────
export const deleteAccount = async (req, res, next) => {
  try {
    const { password } = req.body;
    if (!password) {
      return errorResponse(res, 400, "Password confirmation is required.");
    }

    const user = await User.findById(req.user._id).select("+password");
    if (!user) return errorResponse(res, 404, "User not found.");

    const ok = await comparePassword(password, user.password);
    if (!ok) return errorResponse(res, 401, "Incorrect password.");

    // Soft delete — keeps generations/payments intact for audit
    user.isActive = false;
    user.email = `${user.email}.deleted.${Date.now()}`; // free the email
    await user.save();

    clearAuthCookie(res);

    return successResponse(res, 200, "Account deleted successfully.");
  } catch (err) {
    next(err);
  }
};

// Handles: register, login, admin login, logout, forgot/verify/reset password, me.

import User from "../models/user.model.js";
import Otp from "../models/otp.model.js";
import PricingRules from "../models/pricingRules.model.js";
import Settings from "../models/settings.model.js";
import CreditTransaction from "../models/creditTransaction.model.js";

import { hashPassword, comparePassword } from "../utils/password.util.js";
import {
  generateToken,
  setAuthCookie,
  clearAuthCookie,
} from "../utils/token.util.js";
import {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinary.util.js";
import { generateOTP, getOTPExpiry } from "../utils/otp.util.js";
import { sendOTPEmail, sendWelcomeEmail } from "../utils/email.util.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// POST /api/auth/register
// ────────────────────────────────────────────────────────────
export const register = async (req, res, next) => {
  try {
    // 1. Block registration if admin has disabled it
    const settings = await Settings.getSingleton();
    if (!settings.allowRegistration) {
      return errorResponse(
        res,
        403,
        "New registrations are currently disabled.",
      );
    }

    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return errorResponse(res, 400, "Name, email and password are required.");
    }
    if (password.length < 6) {
      return errorResponse(res, 400, "Password must be at least 6 characters.");
    }

    // 2. Ensure email is unique
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return errorResponse(res, 409, "Email is already registered.");
    }

    // 3. Upload profile photo (optional) to Cloudinary
    let profilePhoto = { url: "", publicId: "" };
    if (req.file) {
      const uploaded = await uploadBufferToCloudinary(
        req.file.buffer,
        "visionary/profiles",
      );
      profilePhoto = { url: uploaded.secure_url, publicId: uploaded.public_id };
    }

    // 4. Pull signup bonus from pricing rules
    const rules = await PricingRules.getSingleton();
    const signupBonus = rules.signupBonus || 0;

    // 5. Create user with bonus credits
    const hashed = await hashPassword(password);
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashed,
      profilePhoto,
      role: "user",
      credits: signupBonus,
    });

    // 6. Log the signup-bonus credit transaction
    if (signupBonus > 0) {
      await CreditTransaction.create({
        user: user._id,
        type: "signup-bonus",
        amount: signupBonus,
        balanceAfter: signupBonus,
        description: "Welcome bonus on signup",
      });
    }

    // 7. Issue JWT cookie
    const token = generateToken({ id: user._id, role: user.role });
    setAuthCookie(res, token);

    // 8. Send welcome email (non-blocking — don't fail registration if email fails)
    sendWelcomeEmail(user.email, user.name, signupBonus).catch((err) =>
      console.warn("Welcome email failed:", err.message),
    );

    // 9. Return sanitized user
    const safe = user.toObject();
    delete safe.password;

    return successResponse(res, 201, "Registration successful.", {
      user: safe,
    });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// POST /api/auth/login
// ────────────────────────────────────────────────────────────
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return errorResponse(res, 400, "Email and password are required.");
    }

    // Must explicitly select password (schema has select: false)
    const user = await User.findOne({ email: email.toLowerCase() }).select(
      "+password",
    );
    if (!user) {
      return errorResponse(res, 401, "Invalid email or password.");
    }
    if (!user.isActive) {
      return errorResponse(res, 403, "Your account has been disabled.");
    }
    if (user.role !== "user") {
      return errorResponse(
        res,
        403,
        "Please use the admin login page for admin accounts.",
      );
    }

    const ok = await comparePassword(password, user.password);
    if (!ok) {
      return errorResponse(res, 401, "Invalid email or password.");
    }

    // Track lastLogin for DAU analytics
    user.lastLogin = new Date();
    await user.save();

    const token = generateToken({ id: user._id, role: user.role });
    setAuthCookie(res, token);

    const safe = user.toObject();
    delete safe.password;

    return successResponse(res, 200, "Login successful.", { user: safe });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// POST /api/auth/admin-login
// Credentials MUST match .env values. Admin user is seeded on server startup.
// ────────────────────────────────────────────────────────────
export const adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return errorResponse(res, 400, "Email and password are required.");
    }

    // 1. Hard-check against environment variables (spec requirement)
    const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "").toLowerCase();
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";

    if (email.toLowerCase() !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return errorResponse(res, 401, "Invalid admin credentials.");
    }

    // 2. Load the admin user from the DB (seeded at startup)
    const admin = await User.findOne({
      email: ADMIN_EMAIL,
      role: "admin",
    });
    if (!admin) {
      return errorResponse(
        res,
        500,
        "Admin account is not initialized on the server.",
      );
    }

    admin.lastLogin = new Date();
    await admin.save();

    const token = generateToken({ id: admin._id, role: "admin" });
    setAuthCookie(res, token);

    const safe = admin.toObject();
    delete safe.password;

    return successResponse(res, 200, "Admin login successful.", { user: safe });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// POST /api/auth/logout
// ────────────────────────────────────────────────────────────
export const logout = async (req, res) => {
  clearAuthCookie(res);
  return successResponse(res, 200, "Logged out successfully.");
};

// ────────────────────────────────────────────────────────────
// GET /api/auth/me  — Returns the currently authenticated user
// ────────────────────────────────────────────────────────────
export const me = async (req, res, next) => {
  try {
    // req.user is set by authMiddleware
    return successResponse(res, 200, "Authenticated.", { user: req.user });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// POST /api/auth/forgot-password — body: { email }
// ────────────────────────────────────────────────────────────
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) return errorResponse(res, 400, "Email is required.");

    const user = await User.findOne({
      email: email.toLowerCase(),
      role: "user",
    });

    // To prevent email enumeration, respond identically whether or not the
    // user exists. But we DO send an email only if they exist.
    if (user) {
      const otp = generateOTP();
      const expiresAt = getOTPExpiry(10);

      // Invalidate any previous OTPs for this email
      await Otp.deleteMany({ email: user.email });
      await Otp.create({ email: user.email, otp, expiresAt });

      sendOTPEmail(user.email, user.name, otp).catch((err) =>
        console.warn("OTP email failed:", err.message),
      );
    }

    return successResponse(
      res,
      200,
      "If an account exists with that email, an OTP has been sent.",
    );
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// POST /api/auth/verify-otp — body: { email, otp }
// ────────────────────────────────────────────────────────────
export const verifyOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return errorResponse(res, 400, "Email and OTP are required.");
    }

    const record = await Otp.findOne({ email: email.toLowerCase() }).sort({
      createdAt: -1,
    });
    if (!record) {
      return errorResponse(res, 400, "OTP is invalid or has expired.");
    }
    if (record.expiresAt < new Date()) {
      return errorResponse(
        res,
        400,
        "OTP has expired. Please request a new one.",
      );
    }
    if (record.attempts >= 5) {
      return errorResponse(
        res,
        429,
        "Too many failed attempts. Request a new OTP.",
      );
    }

    if (record.otp !== otp) {
      record.attempts += 1;
      await record.save();
      return errorResponse(res, 400, "Incorrect OTP.");
    }

    // Mark as verified — required for reset endpoint
    record.verified = true;
    await record.save();

    return successResponse(res, 200, "OTP verified successfully.");
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// POST /api/auth/reset-password — body: { email, otp, newPassword }
// ────────────────────────────────────────────────────────────
export const resetPassword = async (req, res, next) => {
  try {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword) {
      return errorResponse(res, 400, "All fields are required.");
    }
    if (newPassword.length < 6) {
      return errorResponse(res, 400, "Password must be at least 6 characters.");
    }

    const record = await Otp.findOne({
      email: email.toLowerCase(),
      otp,
      verified: true,
    });
    if (!record) {
      return errorResponse(res, 400, "OTP not verified or expired.");
    }
    if (record.expiresAt < new Date()) {
      return errorResponse(res, 400, "OTP has expired.");
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return errorResponse(res, 404, "User not found.");
    }

    user.password = await hashPassword(newPassword);
    await user.save();

    // Burn the OTP
    await Otp.deleteMany({ email: user.email });

    return successResponse(res, 200, "Password has been reset successfully.");
  } catch (err) {
    next(err);
  }
};

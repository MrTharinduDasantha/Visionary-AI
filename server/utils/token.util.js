// JWT generation + cookie setter / clearer.

import jwt from "jsonwebtoken";

/**
 * Sign a JWT with the user's id and role.
 */
export const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

/**
 * Attach the JWT to the response as a secure HTTP-only cookie.
 */
export const setAuthCookie = (res, token) => {
  const isProd = process.env.NODE_ENV === "production";

  res.cookie(process.env.COOKIE_NAME, token, {
    httpOnly: true, // not readable by JS — prevents XSS theft
    secure: isProd, // only sent over HTTPS in production
    sameSite: isProd ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};

/**
 * Remove the cookie on logout.
 */
export const clearAuthCookie = (res) => {
  const isProd = process.env.NODE_ENV === "production";

  res.clearCookie(process.env.COOKIE_NAME, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
  });
};

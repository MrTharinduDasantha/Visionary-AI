// Protects routes that require a logged-in user.
// Verifies the JWT stored in an HTTP-only cookie and attaches the user to req.

import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { errorResponse } from "../utils/response.util.js";

const authMiddleware = async (req, res, next) => {
  try {
    // 1. Pull token from the secured HTTP-only cookie
    const token = req.cookies?.[process.env.COOKIE_NAME];

    if (!token) {
      return errorResponse(res, 401, "Not authenticated. Please log in.");
    }

    // 2. Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Fetch the user (without password) — ensures account still exists
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return errorResponse(res, 401, "User no longer exists.");
    }

    // 4. Block disabled accounts immediately
    if (!user.isActive) {
      return errorResponse(
        res,
        403,
        "Your account has been disabled. Please contact support.",
      );
    }

    // 5. Attach the user to the request and continue
    req.user = user;
    next();
  } catch (error) {
    console.error("Auth middleware error:", error.message);
    return errorResponse(res, 401, "Invalid or expired session.");
  }
};

export default authMiddleware;

// Runs AFTER auth.middleware.js. Ensures the authenticated user has admin role.

import { errorResponse } from "../utils/response.util.js";

const adminAuthMiddleware = (req, res, next) => {
  // req.user is populated by authMiddleware
  if (!req.user) {
    return errorResponse(res, 401, "Authentication required.");
  }

  if (req.user.role !== "admin") {
    return errorResponse(res, 403, "Access denied. Admin privileges required.");
  }

  next();
};

export default adminAuthMiddleware;

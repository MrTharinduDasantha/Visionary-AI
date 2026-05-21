// IMPORTANT: server.js mounts this BEFORE express.json() so the raw body is preserved.

import express from "express";
import { handleStripeWebhook } from "../controllers/stripeWebhook.controller.js";

const router = express.Router();

// express.raw with content type application/json gives us a Buffer body
router.post(
  "/stripe",
  express.raw({ type: "application/json" }),
  handleStripeWebhook,
);

export default router;

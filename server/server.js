// Wires middleware, mounts routes, seeds the admin user, and starts Express.

import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import connectMongoDB from "./configs/connectMongoDB.config.js";

// Models needed for the startup admin seeder
import User from "./models/user.model.js";
import AiConfig from "./models/aiConfig.model.js";
import PricingRules from "./models/pricingRules.model.js";
import Settings from "./models/settings.model.js";
import { hashPassword } from "./utils/password.util.js";

// Routes
import authRoute from "./routes/auth.route.js";
import userRoute from "./routes/user.route.js";
import generationRoute from "./routes/generation.route.js";
import enhanceRoute from "./routes/enhance.route.js";
import variationRoute from "./routes/variation.route.js";
import editRoute from "./routes/edit.route.js";
import upscaleRoute from "./routes/upscale.route.js";
import imageRoute from "./routes/image.route.js";
import downloadRoute from "./routes/download.route.js";
import historyRoute from "./routes/history.route.js";
import communityRoute from "./routes/community.route.js";
import creditRoute from "./routes/credit.route.js";
import packageRoute from "./routes/package.route.js";
import paymentRoute from "./routes/payment.route.js";
import stripeWebhookRoute from "./routes/stripeWebhook.route.js";
import adminRoute from "./routes/admin.route.js";
import adminUserRoute from "./routes/adminUser.route.js";
import aiConfigRoute from "./routes/aiConfig.route.js";
import pricingRoute from "./routes/pricing.route.js";
import moderationRoute from "./routes/moderation.route.js";
import settingsRoute from "./routes/settings.route.js";

// Error handler
import errorHandler from "./middlewares/errorHandler.middleware.js";

const app = express();
const PORT = process.env.PORT || 5000;

// ────────────────────────────────────────────────────────────
// Security & Logging Middleware
// ────────────────────────────────────────────────────────────
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(cookieParser());

// ────────────────────────────────────────────────────────────
// Stripe Webhook MUST be mounted BEFORE express.json()
// because it needs the raw body for signature verification.
// ────────────────────────────────────────────────────────────
app.use("/api/webhook", stripeWebhookRoute);

// ────────────────────────────────────────────────────────────
// Body Parsers (every other route)
// ────────────────────────────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// ────────────────────────────────────────────────────────────
// Health check
// ────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Visionary AI API is running ✨",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

// ────────────────────────────────────────────────────────────
// API Routes
// ────────────────────────────────────────────────────────────
// Auth & Users
app.use("/api/auth", authRoute);
app.use("/api/user", userRoute);

// Generation Core
app.use("/api/generation", generationRoute);
app.use("/api/enhance", enhanceRoute);
app.use("/api/variation", variationRoute);
app.use("/api/edit", editRoute);
app.use("/api/upscale", upscaleRoute);

// Gallery & Content
app.use("/api/image", imageRoute);
app.use("/api/download", downloadRoute);
app.use("/api/history", historyRoute);
app.use("/api/community", communityRoute);

// Credits & Payments
app.use("/api/credit", creditRoute);
app.use("/api/package", packageRoute);
app.use("/api/payment", paymentRoute);

// Admin
app.use("/api/admin/dashboard", adminRoute);
app.use("/api/admin/users", adminUserRoute);
app.use("/api/admin/ai-config", aiConfigRoute);
app.use("/api/admin/pricing", pricingRoute);
app.use("/api/admin/moderation", moderationRoute);

// Settings (mixed public + admin)
app.use("/api/settings", settingsRoute);

// ────────────────────────────────────────────────────────────
// 404 + Centralized Error Handler
// ────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});
app.use(errorHandler);

// ────────────────────────────────────────────────────────────
// Seed Functions — run once at startup
// ────────────────────────────────────────────────────────────
const seedAdmin = async () => {
  try {
    const email = (process.env.ADMIN_EMAIL || "").toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    const name = process.env.ADMIN_NAME || "Visionary Admin";

    if (!email || !password) {
      console.warn(
        "⚠️ ADMIN_EMAIL / ADMIN_PASSWORD missing — admin seeder skipped.",
      );
      return;
    }

    let admin = await User.findOne({ email });
    if (!admin) {
      const hashed = await hashPassword(password);
      admin = await User.create({
        name,
        email,
        password: hashed,
        role: "admin",
        isActive: true,
        credits: 0,
      });
      console.log(`👑 Admin created: ${email}`);
    } else {
      // Keep the admin password in sync with .env (lets you rotate it easily)
      admin.password = await hashPassword(password);
      admin.role = "admin";
      admin.isActive = true;
      admin.name = name;
      await admin.save();
      console.log(`👑 Admin synced with .env: ${email}`);
    }
  } catch (err) {
    console.error("Admin seed error:", err.message);
  }
};

const seedSingletons = async () => {
  try {
    await AiConfig.getSingleton();
    await PricingRules.getSingleton();
    await Settings.getSingleton();
    console.log(
      "⚙️ Singleton config docs ready (AiConfig, PricingRules, Settings).",
    );
  } catch (err) {
    console.error("Singleton seed error:", err.message);
  }
};

// ────────────────────────────────────────────────────────────
// Boot Server
// ────────────────────────────────────────────────────────────
const start = async () => {
  await connectMongoDB();
  await seedSingletons();
  await seedAdmin();

  app.listen(PORT, () => {
    console.log(`🚀 Visionary AI server running on http://localhost:${PORT}`);
  });
};

start();

// Graceful shutdown
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);
});
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
  process.exit(1);
});

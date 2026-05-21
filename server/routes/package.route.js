import express from "express";
import { listPackages, getPackage } from "../controllers/package.controller.js";

const router = express.Router();

// Public — pricing page can be viewed before login
router.get("/", listPackages);
router.get("/:id", getPackage);

export default router;

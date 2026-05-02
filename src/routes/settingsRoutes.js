import express from "express";
import { getSetting, upsertSetting } from "../controllers/settingsController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:key?", getSetting);
router.put("/:key?", protect, adminOnly, upsertSetting);

export default router;

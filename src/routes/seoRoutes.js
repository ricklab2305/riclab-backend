import express from "express";
import {
  createSeoSetting,
  deleteSeoSetting,
  getSeoSetting,
  listSeoSettings,
  updateSeoSettingById,
  upsertSeoSetting
} from "../controllers/settingsController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", listSeoSettings);
router.post("/", protect, adminOnly, createSeoSetting);
router.put("/:id", protect, adminOnly, updateSeoSettingById);
router.delete("/:id", protect, adminOnly, deleteSeoSetting);
router.get("/:pageKey", getSeoSetting);
router.patch("/:pageKey", protect, adminOnly, upsertSeoSetting);

export default router;

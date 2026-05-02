import express from "express";
import {
  getCrmSettings,
  triggerCrmSync,
  upsertCrmSettings
} from "../controllers/crmController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/settings", protect, adminOnly, getCrmSettings);
router.put("/settings", protect, adminOnly, upsertCrmSettings);
router.post("/sync-leads", protect, adminOnly, triggerCrmSync);

export default router;

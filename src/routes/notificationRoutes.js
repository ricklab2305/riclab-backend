import express from "express";
import {
  createNotificationTemplate,
  getNotificationLogs,
  getNotificationTemplates,
  sendNotificationPlaceholder,
  updateNotificationTemplate
} from "../controllers/notificationController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/templates", protect, adminOnly, getNotificationTemplates);
router.post("/templates", protect, adminOnly, createNotificationTemplate);
router.put("/templates/:id", protect, adminOnly, updateNotificationTemplate);
router.get("/logs", protect, adminOnly, getNotificationLogs);
router.post("/send", protect, adminOnly, sendNotificationPlaceholder);

export default router;

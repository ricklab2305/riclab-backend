import express from "express";
import {
  createContactLead,
  createCourseInquiry,
  createDemoBooking,
  createIndustryLead,
  createSchoolLead,
  addLeadNote,
  exportLeadsCsv,
  updateLead,
  getLeads
} from "../controllers/leadController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";
import { requireCaptchaIfConfigured } from "../middleware/securityMiddleware.js";

const router = express.Router();

router.post("/course-inquiry", requireCaptchaIfConfigured, createCourseInquiry);
router.post("/demo-booking", requireCaptchaIfConfigured, createDemoBooking);
router.post("/school-lead", requireCaptchaIfConfigured, createSchoolLead);
router.post("/industry-lead", requireCaptchaIfConfigured, createIndustryLead);
router.post("/contact", requireCaptchaIfConfigured, createContactLead);
router.get("/export", protect, adminOnly, exportLeadsCsv);
router.get("/all", protect, adminOnly, getLeads);
router.put("/:id", protect, adminOnly, updateLead);
router.post("/:id/notes", protect, adminOnly, addLeadNote);

export default router;

import express from "express";
import {
  getStudentDashboard,
  getStudentEnrollments,
  upsertEnrollment
} from "../controllers/studentController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/dashboard", protect, getStudentDashboard);
router.get("/courses", protect, getStudentEnrollments);
router.post("/courses", protect, adminOnly, upsertEnrollment);
router.put("/courses/:id", protect, adminOnly, upsertEnrollment);

export default router;

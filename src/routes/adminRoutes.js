import express from "express";
import { getActivityLogs, getAdminOverview, getBackup, getReports } from "../controllers/adminController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect, adminOnly);
router.get("/overview", getAdminOverview);
router.get("/reports", getReports);
router.get("/activity", getActivityLogs);
router.get("/backup", getBackup);

export default router;

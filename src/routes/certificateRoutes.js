import express from "express";
import {
  createCertificate,
  getCertificateDownload,
  getCertificates
} from "../controllers/certificateController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getCertificates);
router.post("/", protect, adminOnly, createCertificate);
router.get("/:id/download", protect, getCertificateDownload);

export default router;

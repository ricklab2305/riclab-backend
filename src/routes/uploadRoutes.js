import express from "express";
import { listUploadedImages, uploadImage } from "../controllers/uploadController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", protect, adminOnly, listUploadedImages);
router.post("/", protect, adminOnly, upload.single("image"), uploadImage);

export default router;

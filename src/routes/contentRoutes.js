import express from "express";
import { getContentByKey, updateContentByKey } from "../controllers/contentController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:key", getContentByKey);
router.put("/:key", protect, adminOnly, updateContentByKey);

export default router;

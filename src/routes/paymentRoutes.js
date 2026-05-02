import express from "express";
import {
  createPaymentIntent,
  getPaymentConfig,
  getPayments,
  razorpayWebhook,
  updatePaymentStatus
} from "../controllers/paymentController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/config", getPaymentConfig);
router.post("/create-intent", protect, createPaymentIntent);
router.post("/razorpay/webhook", razorpayWebhook);
router.get("/", protect, getPayments);
router.put("/:id", protect, adminOnly, updatePaymentStatus);

export default router;

import express from "express";
import {
  createOrder,
  getOrders,
  getOrderTracking,
  updateOrderTracking,
  updateOrderStatus
} from "../controllers/orderController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createOrder);
router.get("/", protect, getOrders);
router.put("/:id", protect, adminOnly, updateOrderStatus);
router.get("/:id/tracking", protect, getOrderTracking);
router.put("/:id/tracking", protect, adminOnly, updateOrderTracking);

export default router;

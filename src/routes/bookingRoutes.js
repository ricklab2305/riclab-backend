import express from "express";
import {
  createBooking,
  createBookingSlot,
  addBookingNote,
  exportBookingsCsv,
  getBookings,
  getBookingSlots,
  updateBooking,
  updateBookingSlot
} from "../controllers/bookingController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";
import { requireCaptchaIfConfigured } from "../middleware/securityMiddleware.js";

const router = express.Router();

router.get("/slots", getBookingSlots);
router.post("/slots", protect, adminOnly, createBookingSlot);
router.put("/slots/:id", protect, adminOnly, updateBookingSlot);
router.post("/", requireCaptchaIfConfigured, createBooking);
router.get("/", protect, getBookings);
router.get("/export", protect, adminOnly, exportBookingsCsv);
router.put("/:id", protect, adminOnly, updateBooking);
router.post("/:id/notes", protect, adminOnly, addBookingNote);

export default router;

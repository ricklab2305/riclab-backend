import { Booking } from "../models/Booking.js";
import { BookingSlot } from "../models/BookingSlot.js";
import { toCsv } from "../utils/csv.js";

export const getBookingSlots = async (req, res) => {
  const slots = await BookingSlot.find({ active: true }).sort({ date: 1, startTime: 1 });
  res.json(slots);
};

export const createBookingSlot = async (req, res) => {
  const slot = await BookingSlot.create(req.body);
  res.status(201).json(slot);
};

export const updateBookingSlot = async (req, res) => {
  const slot = await BookingSlot.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(slot);
};

export const createBooking = async (req, res) => {
  if (!req.body.slotId) {
    const booking = await Booking.create({
      user: req.user?._id,
      name: req.body.studentName || req.body.name,
      studentName: req.body.studentName || req.body.name || "",
      parentName: req.body.parentName || "",
      className: req.body.class || req.body.className || "",
      phone: req.body.phone,
      email: req.body.email,
      type: req.body.type || "demo",
      interestedCourse: req.body.interestedCourse || req.body.course || "",
      preferredDate: req.body.preferredDate,
      preferredTime: req.body.preferredTime || "",
      leadSource: req.body.leadSource || "Hero demo form",
      notes: req.body.message || req.body.notes || ""
    });

    return res.status(201).json(booking);
  }

  const slot = await BookingSlot.findById(req.body.slotId);

  if (!slot || !slot.active) {
    return res.status(404).json({ message: "Booking slot not available" });
  }

  const currentBookings = await Booking.countDocuments({
    slot: slot._id,
    status: { $in: ["booked", "confirmed"] }
  });

  if (currentBookings >= slot.capacity) {
    return res.status(400).json({ message: "This slot is already full" });
  }

  const booking = await Booking.create({
    user: req.user?._id,
    slot: slot._id,
    name: req.body.name,
    studentName: req.body.studentName || req.body.name || "",
    parentName: req.body.parentName || "",
    className: req.body.class || req.body.className || "",
    phone: req.body.phone,
    email: req.body.email,
    type: req.body.type || slot.availableFor,
    interestedCourse: req.body.interestedCourse || req.body.course || "",
    preferredDate: slot.date,
    preferredTime: `${slot.startTime} - ${slot.endTime}`,
    leadSource: req.body.leadSource || "Course booking calendar",
    notes: req.body.notes
  });

  res.status(201).json(booking);
};

export const getBookings = async (req, res) => {
  const adminRoles = ["super-admin", "admin", "staff", "teacher", "shop-manager"];
  const query = adminRoles.includes(req.user.role) ? {} : { user: req.user._id };
  const bookings = await Booking.find(query).populate("slot").sort({ createdAt: -1 });
  res.json(bookings);
};

export const updateBooking = async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Booking not found" });

  Object.assign(booking, req.body);
  if (req.body.note) {
    booking.adminNotes.push({ text: req.body.note, createdBy: req.user._id });
  }
  await booking.save();
  res.json(booking);
};

export const addBookingNote = async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Booking not found" });

  booking.adminNotes.push({ text: req.body.text, createdBy: req.user._id });
  await booking.save();
  res.json(booking);
};

export const exportBookingsCsv = async (req, res) => {
  const bookings = await Booking.find().populate("slot").sort({ createdAt: -1 });
  res.header("Content-Type", "text/csv");
  res.attachment("riclab-bookings.csv");
  res.send(toCsv(bookings));
};

import mongoose from "mongoose";

const bookingSlotSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    date: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    capacity: { type: Number, default: 10 },
    availableFor: {
      type: String,
      enum: ["course", "demo", "school", "general"],
      default: "course"
    },
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const BookingSlot = mongoose.model("BookingSlot", bookingSlotSchema);

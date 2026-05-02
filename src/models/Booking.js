import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    slot: { type: mongoose.Schema.Types.ObjectId, ref: "BookingSlot" },
    name: { type: String, required: true },
    studentName: { type: String, default: "" },
    parentName: { type: String, default: "" },
    className: { type: String, default: "" },
    phone: { type: String, required: true },
    email: { type: String, default: "" },
    interestedCourse: { type: String, default: "" },
    preferredDate: { type: Date },
    preferredTime: { type: String, default: "" },
    leadSource: { type: String, default: "" },
    followUpDate: { type: Date },
    adminNotes: {
      type: [
        new mongoose.Schema(
          {
            text: { type: String, required: true },
            createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
            createdAt: { type: Date, default: Date.now }
          },
          { _id: false }
        )
      ],
      default: []
    },
    type: {
      type: String,
      enum: ["course", "demo", "school", "general"],
      default: "course"
    },
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: [
        "New",
        "Contacted",
        "Demo scheduled",
        "Demo completed",
        "Converted",
        "Not interested",
        "booked",
        "confirmed",
        "completed",
        "cancelled"
      ],
      default: "New"
    }
  },
  { timestamps: true }
);

export const Booking = mongoose.model("Booking", bookingSchema);

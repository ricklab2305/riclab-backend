import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    studentName: { type: String, default: "" },
    parentName: { type: String, default: "" },
    phone: { type: String, default: "" },
    email: { type: String, default: "" },
    className: { type: String, default: "" },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded", "offline"],
      default: "pending"
    },
    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

const summerCampSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    eligibility: { type: String, default: "" },
    startDate: { type: Date },
    endDate: { type: Date },
    batchTiming: { type: String, default: "" },
    fees: { type: Number, default: 0 },
    seatLimit: { type: Number, default: 0 },
    availableSeats: { type: Number, default: 0 },
    projectsIncluded: { type: [String], default: [] },
    image: {
      src: { type: String, default: "" },
      alt: { type: String, default: "" }
    },
    registrations: { type: [registrationSchema], default: [] },
    status: { type: String, enum: ["draft", "active", "closed"], default: "draft" }
  },
  { timestamps: true }
);

export const SummerCamp = mongoose.model("SummerCamp", summerCampSchema);

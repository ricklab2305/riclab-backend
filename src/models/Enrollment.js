import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    courseName: { type: String, required: true },
    category: { type: String, default: "robotics" },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    nextSession: { type: Date },
    status: {
      type: String,
      enum: ["active", "completed", "paused"],
      default: "active"
    },
    resources: { type: [String], default: [] },
    certificateEligible: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Enrollment = mongoose.model("Enrollment", enrollmentSchema);

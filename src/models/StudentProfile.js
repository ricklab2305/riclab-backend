import mongoose from "mongoose";

const studentProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    studentName: { type: String, required: true },
    parentName: { type: String, default: "" },
    parentPhone: { type: String, default: "" },
    parentEmail: { type: String, default: "" },
    className: { type: String, default: "" },
    schoolName: { type: String, default: "" },
    courseEnrolled: { type: String, default: "" },
    batch: { type: mongoose.Schema.Types.ObjectId, ref: "Batch" },
    feesStatus: {
      type: String,
      enum: ["pending", "partial", "paid", "scholarship"],
      default: "pending"
    },
    attendanceSummary: {
      present: { type: Number, default: 0 },
      absent: { type: Number, default: 0 }
    },
    projectProgress: { type: Number, min: 0, max: 100, default: 0 },
    certificateStatus: {
      type: String,
      enum: ["not-started", "eligible", "issued"],
      default: "not-started"
    },
    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

export const StudentProfile = mongoose.model("StudentProfile", studentProfileSchema);

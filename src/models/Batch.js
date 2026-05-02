import mongoose from "mongoose";

const batchSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
    courseName: { type: String, default: "" },
    level: { type: String, default: "" },
    days: { type: [String], default: [] },
    time: { type: String, default: "" },
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    teacherName: { type: String, default: "" },
    seatLimit: { type: Number, default: 0 },
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: "StudentProfile" }],
    status: { type: String, enum: ["active", "inactive", "completed"], default: "active" }
  },
  { timestamps: true }
);

export const Batch = mongoose.model("Batch", batchSchema);

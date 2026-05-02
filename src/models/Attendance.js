import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "StudentProfile" },
    studentName: { type: String, default: "" },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
    courseName: { type: String, default: "" },
    batch: { type: mongoose.Schema.Types.ObjectId, ref: "Batch" },
    date: { type: Date, default: Date.now },
    status: { type: String, enum: ["present", "absent", "late"], default: "present" },
    remarks: { type: String, default: "" },
    markedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

export const Attendance = mongoose.model("Attendance", attendanceSchema);

import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    enrollment: { type: mongoose.Schema.Types.ObjectId, ref: "Enrollment" },
    title: { type: String, required: true },
    certificateNumber: { type: String, required: true, unique: true },
    issueDate: { type: Date, default: Date.now },
    fileUrl: { type: String, default: "" },
    status: {
      type: String,
      enum: ["generated", "published", "revoked"],
      default: "generated"
    }
  },
  { timestamps: true }
);

export const Certificate = mongoose.model("Certificate", certificateSchema);

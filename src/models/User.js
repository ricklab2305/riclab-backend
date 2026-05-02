import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, default: "" },
    role: {
      type: String,
      enum: ["super-admin", "admin", "staff", "teacher", "shop-manager", "user"],
      default: "user"
    },
    active: { type: Boolean, default: true },
    resetPasswordToken: { type: String, default: "" },
    resetPasswordExpires: { type: Date },
    studentProfile: {
      grade: { type: String, default: "" },
      schoolName: { type: String, default: "" },
      interests: { type: [String], default: [] },
      guardianName: { type: String, default: "" }
    }
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);

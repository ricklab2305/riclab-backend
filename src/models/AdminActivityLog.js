import mongoose from "mongoose";

const adminActivityLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    action: { type: String, required: true },
    entity: { type: String, default: "" },
    entityId: { type: String, default: "" },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
    ip: { type: String, default: "" }
  },
  { timestamps: true }
);

export const AdminActivityLog = mongoose.model("AdminActivityLog", adminActivityLogSchema);

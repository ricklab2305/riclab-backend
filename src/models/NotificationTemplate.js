import mongoose from "mongoose";

const notificationTemplateSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    channel: {
      type: String,
      enum: ["email", "sms", "whatsapp"],
      required: true
    },
    event: { type: String, required: true },
    subject: { type: String, default: "" },
    body: { type: String, required: true },
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const NotificationTemplate = mongoose.model("NotificationTemplate", notificationTemplateSchema);

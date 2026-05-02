import mongoose from "mongoose";

const notificationLogSchema = new mongoose.Schema(
  {
    channel: {
      type: String,
      enum: ["email", "sms", "whatsapp"],
      required: true
    },
    event: { type: String, required: true },
    recipient: { type: String, required: true },
    status: {
      type: String,
      enum: ["queued", "sent", "failed"],
      default: "queued"
    },
    payload: { type: mongoose.Schema.Types.Mixed, default: {} },
    providerResponse: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

export const NotificationLog = mongoose.model("NotificationLog", notificationLogSchema);

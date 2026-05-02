import mongoose from "mongoose";

const crmIntegrationSchema = new mongoose.Schema(
  {
    provider: { type: String, default: "generic-crm" },
    enabled: { type: Boolean, default: false },
    apiBaseUrl: { type: String, default: "" },
    webhookUrl: { type: String, default: "" },
    apiKeyHint: { type: String, default: "" },
    lastSyncAt: { type: Date },
    lastSyncStatus: { type: String, default: "idle" },
    syncNotes: { type: String, default: "" }
  },
  { timestamps: true }
);

export const CrmIntegration = mongoose.model("CrmIntegration", crmIntegrationSchema);

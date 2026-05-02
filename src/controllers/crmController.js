import { CrmIntegration } from "../models/CrmIntegration.js";
import { Lead } from "../models/Lead.js";

export const getCrmSettings = async (req, res) => {
  const settings = await CrmIntegration.findOne();
  res.json(
    settings || {
      provider: "generic-crm",
      enabled: false,
      apiBaseUrl: "",
      webhookUrl: "",
      apiKeyHint: "",
      lastSyncStatus: "idle",
      syncNotes: "Configure CRM credentials to activate lead sync."
    }
  );
};

export const upsertCrmSettings = async (req, res) => {
  const settings = await CrmIntegration.findOneAndUpdate({}, req.body, {
    new: true,
    upsert: true,
    setDefaultsOnInsert: true
  });

  res.json(settings);
};

export const triggerCrmSync = async (req, res) => {
  const pendingLeads = await Lead.find().sort({ createdAt: -1 }).limit(25);
  const settings = await CrmIntegration.findOneAndUpdate(
    {},
    {
      lastSyncAt: new Date(),
      lastSyncStatus: "queued",
      syncNotes: `Prepared ${pendingLeads.length} recent leads for CRM handoff placeholder.`
    },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );

  res.json({
    message: "CRM sync placeholder triggered",
    syncedLeadCount: pendingLeads.length,
    settings
  });
};

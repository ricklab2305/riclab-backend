import { NotificationLog } from "../models/NotificationLog.js";
import { NotificationTemplate } from "../models/NotificationTemplate.js";

export const getNotificationTemplates = async (req, res) => {
  const templates = await NotificationTemplate.find().sort({ createdAt: -1 });
  res.json(templates);
};

export const createNotificationTemplate = async (req, res) => {
  const template = await NotificationTemplate.create(req.body);
  res.status(201).json(template);
};

export const updateNotificationTemplate = async (req, res) => {
  const template = await NotificationTemplate.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(template);
};

export const getNotificationLogs = async (req, res) => {
  const logs = await NotificationLog.find().sort({ createdAt: -1 }).limit(100);
  res.json(logs);
};

export const sendNotificationPlaceholder = async (req, res) => {
  const log = await NotificationLog.create({
    channel: req.body.channel,
    event: req.body.event,
    recipient: req.body.recipient,
    status: "queued",
    payload: {
      subject: req.body.subject,
      body: req.body.body,
      metadata: req.body.metadata || {}
    },
    providerResponse: {
      placeholder: true,
      message: "Connect your notification provider here."
    }
  });

  res.status(201).json(log);
};

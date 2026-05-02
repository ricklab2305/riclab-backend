import { Setting } from "../models/Setting.js";
import { SeoSetting } from "../models/SeoSetting.js";

export const getSetting = async (req, res) => {
  const setting = await Setting.findOne({ key: req.params.key || "business" });
  res.json(setting || { key: req.params.key || "business", data: {} });
};

export const upsertSetting = async (req, res) => {
  const key = req.params.key || req.body.key || "business";
  const setting = await Setting.findOneAndUpdate(
    { key },
    { key, title: req.body.title || key, data: req.body.data || req.body },
    { new: true, upsert: true }
  );
  res.json(setting);
};

export const listSeoSettings = async (req, res) => {
  const settings = await SeoSetting.find().sort({ pageKey: 1 });
  res.json(settings);
};

export const getSeoSetting = async (req, res) => {
  const setting = await SeoSetting.findOne({ pageKey: req.params.pageKey });
  res.json(setting || { pageKey: req.params.pageKey });
};

export const upsertSeoSetting = async (req, res) => {
  const setting = await SeoSetting.findOneAndUpdate(
    { pageKey: req.params.pageKey },
    { ...req.body, pageKey: req.params.pageKey },
    { new: true, upsert: true }
  );
  res.json(setting);
};

export const createSeoSetting = async (req, res) => {
  const setting = await SeoSetting.create(req.body);
  res.status(201).json(setting);
};

export const updateSeoSettingById = async (req, res) => {
  const setting = await SeoSetting.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!setting) return res.status(404).json({ message: "SEO setting not found" });
  res.json(setting);
};

export const deleteSeoSetting = async (req, res) => {
  const setting = await SeoSetting.findByIdAndDelete(req.params.id);
  if (!setting) return res.status(404).json({ message: "SEO setting not found" });
  res.json({ message: "SEO setting deleted" });
};

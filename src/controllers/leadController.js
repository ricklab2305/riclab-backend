import { Lead } from "../models/Lead.js";
import { toCsv } from "../utils/csv.js";

const createLead = (type) => async (req, res) => {
  const lead = await Lead.create({
    type,
    payload: req.body,
    source: req.body.leadSource || req.body.source || type,
    course: req.body.course || req.body.interestedCourse || "",
    timeline: [{ action: "created", note: `Lead submitted from ${type}` }]
  });
  res.status(201).json({ message: "Submitted successfully", lead });
};

export const createCourseInquiry = createLead("course-inquiry");
export const createDemoBooking = createLead("demo-booking");
export const createSchoolLead = createLead("school-lead");
export const createIndustryLead = createLead("industry-lead");
export const createContactLead = createLead("contact");

export const getLeads = async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.source) filter.source = req.query.source;
  if (req.query.type) filter.type = req.query.type;
  if (req.query.course) filter.course = req.query.course;

  const leads = await Lead.find(filter).populate("assignedTo", "name email role").sort({ createdAt: -1 });
  res.json(leads);
};

export const updateLead = async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  if (!lead) return res.status(404).json({ message: "Lead not found" });

  Object.assign(lead, req.body);
  lead.timeline.push({
    action: "updated",
    note: req.body.status ? `Status changed to ${req.body.status}` : "Lead updated",
    createdBy: req.user._id
  });
  await lead.save();
  res.json(lead);
};

export const addLeadNote = async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  if (!lead) return res.status(404).json({ message: "Lead not found" });

  lead.notes.push({ text: req.body.text, createdBy: req.user._id });
  lead.timeline.push({ action: "note", note: req.body.text, createdBy: req.user._id });
  await lead.save();
  res.json(lead);
};

export const exportLeadsCsv = async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 });
  res.header("Content-Type", "text/csv");
  res.attachment("riclab-leads.csv");
  res.send(toCsv(leads));
};

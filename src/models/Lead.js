import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: [
        "course-inquiry",
        "demo-booking",
        "school-lead",
        "industry-lead",
        "contact",
        "shop-inquiry",
        "whatsapp-click"
      ],
      required: true
    },
    payload: { type: mongoose.Schema.Types.Mixed, required: true },
    source: { type: String, default: "" },
    course: { type: String, default: "" },
    status: {
      type: String,
      enum: ["New", "Contacted", "Demo scheduled", "Demo completed", "Converted", "Not interested"],
      default: "New"
    },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    followUpDate: { type: Date },
    converted: { type: Boolean, default: false },
    notes: {
      type: [
        new mongoose.Schema(
          {
            text: { type: String, required: true },
            createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
            createdAt: { type: Date, default: Date.now }
          },
          { _id: false }
        )
      ],
      default: []
    },
    timeline: {
      type: [
        new mongoose.Schema(
          {
            action: { type: String, required: true },
            note: { type: String, default: "" },
            createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
            createdAt: { type: Date, default: Date.now }
          },
          { _id: false }
        )
      ],
      default: []
    }
  },
  { timestamps: true }
);

export const Lead = mongoose.model("Lead", leadSchema);

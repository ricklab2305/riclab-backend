import mongoose from "mongoose";

const contentSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    title: { type: String, default: "" },
    data: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

export const Content = mongoose.model("Content", contentSchema);

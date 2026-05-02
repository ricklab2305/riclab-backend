import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String, default: "" },
    message: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    source: { type: String, default: "manual" },
    showOnFrontend: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    image: {
      src: { type: String, default: "" },
      alt: { type: String, default: "" }
    }
  },
  { timestamps: true }
);

export const Review = mongoose.model("Review", reviewSchema);

import mongoose from "mongoose";

const galleryItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    image: { type: String, required: true },
    videoUrl: { type: String, default: "" },
    category: { type: String, default: "projects" },
    studentName: { type: String, default: "" },
    description: { type: String, default: "" },
    showOnFrontend: { type: Boolean, default: true },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const GalleryItem = mongoose.model("GalleryItem", galleryItemSchema);

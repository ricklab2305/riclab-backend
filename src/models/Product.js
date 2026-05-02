import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    salePrice: { type: Number, default: 0 },
    description: { type: String, default: "" },
    shortDescription: { type: String, default: "" },
    fullDescription: { type: String, default: "" },
    image: { type: String, default: "" },
    galleryImages: { type: [String], default: [] },
    category: { type: String, default: "kits" },
    sku: { type: String, default: "" },
    stock: { type: Number, default: 0 },
    componentsIncluded: { type: [String], default: [] },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);

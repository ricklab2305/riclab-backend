import mongoose from "mongoose";

const seoSettingSchema = new mongoose.Schema(
  {
    pageKey: { type: String, required: true, unique: true },
    title: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
    metaKeywords: { type: String, default: "" },
    ogImage: {
      src: { type: String, default: "" },
      alt: { type: String, default: "" }
    },
    canonicalUrl: { type: String, default: "" },
    robots: { type: String, default: "index,follow" },
    schemaMarkup: { type: mongoose.Schema.Types.Mixed, default: {} },
    published: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const SeoSetting = mongoose.model("SeoSetting", seoSettingSchema);

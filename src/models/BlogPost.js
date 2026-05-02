import mongoose from "mongoose";

const blogPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, default: "" },
    coverImage: { type: String, default: "" },
    content: { type: String, default: "" },
    category: { type: String, default: "learning" },
    tags: { type: [String], default: [] },
    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
    scheduledAt: { type: Date },
    published: { type: Boolean, default: false },
    authorName: { type: String, default: "RICLAB Team" }
  },
  { timestamps: true }
);

export const BlogPost = mongoose.model("BlogPost", blogPostSchema);

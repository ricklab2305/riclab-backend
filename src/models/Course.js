import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    level: {
      type: String,
      enum: ["Foundation", "Explorer", "Innovator", "Expert"],
      default: "Foundation"
    },
    classRange: { type: String, default: "Class 4-5" },
    shortDescription: { type: String, default: "" },
    fullDescription: { type: String, default: "" },
    duration: { type: String, default: "" },
    fees: { type: Number, default: 0 },
    numberOfClasses: { type: Number, default: 0 },
    image: {
      src: { type: String, default: "" },
      alt: { type: String, default: "" }
    },
    syllabusModules: { type: [String], default: [] },
    projectsIncluded: { type: [String], default: [] },
    learningOutcomes: { type: [String], default: [] },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const Course = mongoose.model("Course", courseSchema);

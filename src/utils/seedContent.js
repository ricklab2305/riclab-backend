import bcrypt from "bcrypt";
import dotenv from "dotenv";
import { connectDb } from "../config/db.js";
import { BlogPost } from "../models/BlogPost.js";
import { BookingSlot } from "../models/BookingSlot.js";
import { Certificate } from "../models/Certificate.js";
import { Content } from "../models/Content.js";
import { CrmIntegration } from "../models/CrmIntegration.js";
import { Enrollment } from "../models/Enrollment.js";
import { GalleryItem } from "../models/GalleryItem.js";
import { NotificationTemplate } from "../models/NotificationTemplate.js";
import { Product } from "../models/Product.js";
import { Review } from "../models/Review.js";
import { User } from "../models/User.js";
import { defaultContentMap } from "./defaultContent.js";

dotenv.config();

const seed = async () => {
  await connectDb();

  for (const [key, data] of Object.entries(defaultContentMap)) {
    await Content.findOneAndUpdate(
      { key },
      { key, title: key, data },
      { upsert: true, new: true }
    );
  }

  const products = [
    ["Basic Electronics Kit", 1499],
    ["Starter Robotics Kit", 2499],
    ["Advance Robotics Kit", 3999],
    ["Expert Robotics Kit", 6499],
    ["Arduino Uno", 899],
    ["ESP32", 699]
  ];

  for (const [name, price] of products) {
    await Product.findOneAndUpdate(
      { name },
      {
        name,
        price,
        description: `${name} for RICLAB projects and lab activities.`,
        image: `https://placehold.co/600x420/f97316/ffffff?text=${encodeURIComponent(name)}`,
        category: "robotics",
        stock: 25,
        featured: true
      },
      { upsert: true, new: true }
    );
  }

  const reviews = [
    { name: "Priya S.", role: "Parent", message: "The hands-on learning model kept my child excited every week." },
    { name: "Arun Kumar", role: "School Coordinator", message: "RICLAB helped us launch a student innovation lab quickly." },
    { name: "Nisha M.", role: "Student", message: "I built my first smart home prototype here and loved the mentors." }
  ];

  for (const review of reviews) {
    await Review.findOneAndUpdate({ name: review.name }, review, { upsert: true, new: true });
  }

  for (let index = 1; index <= 6; index += 1) {
    await GalleryItem.findOneAndUpdate(
      { title: `Gallery ${index}` },
      {
        title: `Gallery ${index}`,
        description: "Dummy image placeholder for labs and student projects.",
        image: `https://placehold.co/800x600/111827/ffffff?text=RICLAB+Gallery+${index}`
      },
      { upsert: true, new: true }
    );
  }

  const adminEmail = "admin@riclab.com";
  const existingAdmin = await User.findOne({ email: adminEmail });

  if (!existingAdmin) {
    const password = await bcrypt.hash("Admin@123", 10);
    await User.create({
      name: "RICLAB Admin",
      email: adminEmail,
      password,
      role: "admin",
      phone: "9999999999"
    });
  }

  const adminUser = await User.findOne({ email: adminEmail });

  const slots = [
    {
      title: "Weekend Robotics Demo",
      date: "2026-05-03",
      startTime: "10:00",
      endTime: "11:00",
      capacity: 20,
      availableFor: "demo"
    },
    {
      title: "IoT Course Orientation",
      date: "2026-05-05",
      startTime: "17:00",
      endTime: "18:00",
      capacity: 25,
      availableFor: "course"
    }
  ];

  for (const slot of slots) {
    await BookingSlot.findOneAndUpdate(
      { title: slot.title, date: slot.date, startTime: slot.startTime },
      slot,
      { upsert: true, new: true }
    );
  }

  if (adminUser) {
    const enrollment = await Enrollment.findOneAndUpdate(
      { user: adminUser._id, courseName: "Advanced Robotics Mastery" },
      {
        user: adminUser._id,
        courseName: "Advanced Robotics Mastery",
        category: "robotics",
        progress: 78,
        nextSession: new Date("2026-05-06T10:00:00.000Z"),
        status: "active",
        resources: ["Lesson slides", "Circuit workbook", "Capstone checklist"],
        certificateEligible: true
      },
      { upsert: true, new: true }
    );

    await Certificate.findOneAndUpdate(
      { certificateNumber: "RIC-CERT-2026-001" },
      {
        user: adminUser._id,
        enrollment: enrollment._id,
        title: "Robotics Excellence Certificate",
        certificateNumber: "RIC-CERT-2026-001",
        fileUrl: "https://placehold.co/1200x900/111827/ffffff?text=RICLAB+Certificate",
        status: "published"
      },
      { upsert: true, new: true }
    );
  }

  const posts = [
    {
      title: "How students can start with Arduino and sensors",
      slug: "students-start-arduino-sensors",
      excerpt: "A beginner-friendly path into electronics, sensors, and first robot builds.",
      content: "This learning article placeholder is ready for rich editor content from the admin panel.",
      category: "learning",
      tags: ["arduino", "electronics", "beginners"],
      published: true
    },
    {
      title: "Building a school innovation lab roadmap",
      slug: "school-innovation-lab-roadmap",
      excerpt: "A step-by-step guide for schools planning robotics and maker-space rollout.",
      content: "Use this placeholder post to expand into your blog or learning article system.",
      category: "schools",
      tags: ["schools", "lab", "innovation"],
      published: true
    }
  ];

  for (const post of posts) {
    await BlogPost.findOneAndUpdate({ slug: post.slug }, post, { upsert: true, new: true });
  }

  const templates = [
    {
      name: "Demo Booking Confirmation",
      channel: "whatsapp",
      event: "demo_booking_created",
      subject: "",
      body: "Hi {{name}}, your RICLAB demo booking is received. Our team will confirm the slot shortly."
    },
    {
      name: "Order Confirmation Email",
      channel: "email",
      event: "order_created",
      subject: "Your RICLAB order is confirmed",
      body: "Hello {{name}}, your order {{orderId}} has been placed successfully."
    },
    {
      name: "Course Reminder SMS",
      channel: "sms",
      event: "course_session_reminder",
      subject: "",
      body: "Reminder: Your RICLAB session starts at {{time}}."
    }
  ];

  for (const template of templates) {
    await NotificationTemplate.findOneAndUpdate(
      { name: template.name },
      template,
      { upsert: true, new: true }
    );
  }

  await CrmIntegration.findOneAndUpdate(
    {},
    {
      provider: "generic-crm",
      enabled: false,
      apiBaseUrl: "",
      webhookUrl: "",
      apiKeyHint: "Configure your CRM key here",
      lastSyncStatus: "idle",
      syncNotes: "CRM integration placeholder is ready for outbound lead sync."
    },
    { upsert: true, new: true }
  );

  console.log("Seed complete");
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});

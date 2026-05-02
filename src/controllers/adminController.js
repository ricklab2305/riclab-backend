import { Attendance } from "../models/Attendance.js";
import { Booking } from "../models/Booking.js";
import { Course } from "../models/Course.js";
import { GalleryItem } from "../models/GalleryItem.js";
import { Lead } from "../models/Lead.js";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import { Review } from "../models/Review.js";
import { StudentProfile } from "../models/StudentProfile.js";
import { SummerCamp } from "../models/SummerCamp.js";
import { User } from "../models/User.js";
import { AdminActivityLog } from "../models/AdminActivityLog.js";

const startOfMonth = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1);
};

export const getAdminOverview = async (req, res) => {
  const [
    totalLeads,
    demoBookings,
    courseInquiries,
    schoolInquiries,
    productOrders,
    pendingFollowUps,
    recentMessages,
    orders
  ] = await Promise.all([
    Lead.countDocuments(),
    Booking.countDocuments(),
    Lead.countDocuments({ type: "course-inquiry" }),
    Lead.countDocuments({ type: "school-lead" }),
    Order.countDocuments(),
    Lead.countDocuments({ followUpDate: { $lte: new Date() }, status: { $ne: "Converted" } }),
    Lead.find().sort({ createdAt: -1 }).limit(6),
    Order.find({ paymentStatus: { $in: ["paid", "offline"] } })
  ]);

  const revenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);

  res.json({
    cards: {
      totalLeads,
      demoBookings,
      courseInquiries,
      schoolInquiries,
      productOrders,
      revenue,
      pendingFollowUps,
      recentMessages: recentMessages.length
    },
    recentMessages
  });
};

export const getReports = async (req, res) => {
  const since = startOfMonth();
  const [leads, bookings, orders, products, students] = await Promise.all([
    Lead.find({ createdAt: { $gte: since } }),
    Booking.find({ createdAt: { $gte: since } }),
    Order.find({ createdAt: { $gte: since } }),
    Product.find(),
    StudentProfile.find()
  ]);

  const leadsBySource = leads.reduce((acc, lead) => {
    const source = lead.source || lead.type || "unknown";
    acc[source] = (acc[source] || 0) + 1;
    return acc;
  }, {});

  const converted = leads.filter((lead) => lead.status === "Converted" || lead.converted).length;
  const revenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);

  res.json({
    period: "current-month",
    leadsBySource,
    demoConversionRate: leads.length ? Math.round((converted / leads.length) * 100) : 0,
    courseInquiries: leads.filter((lead) => lead.type === "course-inquiry").length,
    productSales: orders.length,
    revenue,
    mostViewedCourses: [],
    mostViewedProducts: products.filter((item) => item.featured).slice(0, 6),
    followUpPending: leads.filter((lead) => lead.followUpDate && new Date(lead.followUpDate) <= new Date()).length,
    activeStudents: students.length,
    bookings: bookings.length
  });
};

export const getBackup = async (req, res) => {
  const [courses, camps, students, products, orders, leads, bookings, gallery, reviews, users] =
    await Promise.all([
      Course.find(),
      SummerCamp.find(),
      StudentProfile.find(),
      Product.find(),
      Order.find(),
      Lead.find(),
      Booking.find(),
      GalleryItem.find(),
      Review.find(),
      User.find().select("-password -resetPasswordToken")
    ]);

  res.json({
    exportedAt: new Date(),
    courses,
    camps,
    students,
    products,
    orders,
    leads,
    bookings,
    gallery,
    reviews,
    users
  });
};

export const getActivityLogs = async (req, res) => {
  const logs = await AdminActivityLog.find().populate("user", "name email role").sort({ createdAt: -1 }).limit(100);
  res.json(logs);
};

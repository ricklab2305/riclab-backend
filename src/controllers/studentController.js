import { Certificate } from "../models/Certificate.js";
import { Enrollment } from "../models/Enrollment.js";
import { Order } from "../models/Order.js";

export const getStudentDashboard = async (req, res) => {
  const [enrollments, certificates, orders] = await Promise.all([
    Enrollment.find({ user: req.user._id }).sort({ createdAt: -1 }),
    Certificate.find({ user: req.user._id }).sort({ createdAt: -1 }),
    Order.find({ user: req.user._id }).sort({ createdAt: -1 })
  ]);

  const activeCourses = enrollments.filter((item) => item.status === "active").length;

  res.json({
    profile: req.user,
    metrics: {
      activeCourses,
      completedCourses: enrollments.filter((item) => item.status === "completed").length,
      certificates: certificates.length,
      orders: orders.length
    },
    enrollments,
    certificates,
    orders
  });
};

export const getStudentEnrollments = async (req, res) => {
  const enrollments = await Enrollment.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(enrollments);
};

export const upsertEnrollment = async (req, res) => {
  let enrollment;

  if (req.params.id) {
    enrollment = await Enrollment.findByIdAndUpdate(req.params.id, req.body, { new: true });
  } else {
    enrollment = await Enrollment.create(req.body);
  }

  res.json(enrollment);
};

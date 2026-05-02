import { Certificate } from "../models/Certificate.js";

export const getCertificates = async (req, res) => {
  const query = req.user.role === "admin" ? {} : { user: req.user._id };
  const certificates = await Certificate.find(query)
    .populate("user", "name email")
    .populate("enrollment", "courseName status")
    .sort({ createdAt: -1 });

  res.json(certificates);
};

export const createCertificate = async (req, res) => {
  const certificate = await Certificate.create(req.body);
  res.status(201).json(certificate);
};

export const getCertificateDownload = async (req, res) => {
  const certificate = await Certificate.findById(req.params.id).populate("user", "name email");

  if (!certificate) {
    return res.status(404).json({ message: "Certificate not found" });
  }

  if (req.user.role !== "admin" && certificate.user._id.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not allowed to access this certificate" });
  }

  res.json({
    certificateId: certificate._id,
    certificateNumber: certificate.certificateNumber,
    title: certificate.title,
    issueDate: certificate.issueDate,
    fileUrl: certificate.fileUrl,
    message: certificate.fileUrl
      ? "Certificate download ready."
      : "Certificate metadata ready. Attach a generated file URL or PDF pipeline next."
  });
};

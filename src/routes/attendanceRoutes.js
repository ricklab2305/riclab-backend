import express from "express";
import { Attendance } from "../models/Attendance.js";
import { createCrudController } from "../controllers/crudController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";
import { toCsv } from "../utils/csv.js";

const router = express.Router();
const controller = createCrudController(Attendance, { populate: ["student", "course", "batch", "markedBy"] });

router.get("/", protect, adminOnly, controller.list);
router.get("/export", protect, adminOnly, async (req, res) => {
  const rows = await Attendance.find().populate("student", "studentName").sort({ date: -1 });
  res.header("Content-Type", "text/csv");
  res.attachment("attendance.csv");
  res.send(toCsv(rows));
});
router.get("/:id", protect, adminOnly, controller.get);
router.post("/", protect, adminOnly, controller.create);
router.put("/:id", protect, adminOnly, controller.update);
router.delete("/:id", protect, adminOnly, controller.remove);

export default router;

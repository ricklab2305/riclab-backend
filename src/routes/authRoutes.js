import express from "express";
import {
  forgotPassword,
  getCurrentUser,
  listUsers,
  loginUser,
  registerUser,
  resetPassword,
  updateUserRole
} from "../controllers/authController.js";
import { adminOnly, allowRoles, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.get("/me", protect, getCurrentUser);
router.get("/users", protect, adminOnly, listUsers);
router.put("/users/:id/role", protect, allowRoles("super-admin", "admin"), updateUserRole);

export default router;

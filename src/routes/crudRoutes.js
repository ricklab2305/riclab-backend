import express from "express";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

export const buildCrudRoutes = (controller, options = {}) => {
  const router = express.Router();
  const publicRead = options.publicRead ?? true;

  router.get("/", publicRead ? controller.list : [protect, adminOnly, controller.list]);
  router.get("/:id", publicRead ? controller.get : [protect, adminOnly, controller.get]);
  router.post("/", protect, adminOnly, controller.create);
  router.put("/:id", protect, adminOnly, controller.update);
  router.delete("/:id", protect, adminOnly, controller.remove);

  return router;
};

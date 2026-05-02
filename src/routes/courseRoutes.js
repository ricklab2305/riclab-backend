import { Course } from "../models/Course.js";
import { createCrudController } from "../controllers/crudController.js";
import { buildCrudRoutes } from "./crudRoutes.js";

const controller = createCrudController(Course, { publicFilter: { status: "active" }, sort: { order: 1, createdAt: -1 } });

export default buildCrudRoutes(controller);

import { StudentProfile } from "../models/StudentProfile.js";
import { createCrudController } from "../controllers/crudController.js";
import { buildCrudRoutes } from "./crudRoutes.js";

const controller = createCrudController(StudentProfile, { populate: ["batch"] });

export default buildCrudRoutes(controller, { publicRead: false });

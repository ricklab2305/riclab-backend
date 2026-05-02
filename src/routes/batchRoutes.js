import { Batch } from "../models/Batch.js";
import { createCrudController } from "../controllers/crudController.js";
import { buildCrudRoutes } from "./crudRoutes.js";

const controller = createCrudController(Batch, { populate: ["course", "teacher", "students"] });

export default buildCrudRoutes(controller, { publicRead: false });

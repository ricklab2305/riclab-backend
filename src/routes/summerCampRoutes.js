import { SummerCamp } from "../models/SummerCamp.js";
import { createCrudController } from "../controllers/crudController.js";
import { buildCrudRoutes } from "./crudRoutes.js";

const controller = createCrudController(SummerCamp, { publicFilter: { status: "active" } });

export default buildCrudRoutes(controller);

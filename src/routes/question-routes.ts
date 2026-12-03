import { Router } from "express";
import { QuestionsController } from "@/controllers/questions-controller";

const questionsRoutes = Router();
const questionsController = new QuestionsController();

questionsRoutes.get("/", questionsController.index);
questionsRoutes.post("/", questionsController.create);
questionsRoutes.get("/", questionsController.show);

export { questionsRoutes };

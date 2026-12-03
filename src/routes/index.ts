import { Router } from "express";
import { usersRoutes } from './users-routes';
import { questionsRoutes } from './question-routes';


const routes = Router();

routes.use("/users", usersRoutes)
routes.use("/questions", questionsRoutes)
export { routes };

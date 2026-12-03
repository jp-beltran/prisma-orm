import { Request, Response } from "express";

class QuestionsController {
  async index(request: Request, response: Response) {
    return response.json();
  }
  async create(request: Request, response: Response) {
    return response.status(201).json();
  }
  async show(request: Request, response: Response) {
    return response.json;
  }
}

export { QuestionsController };

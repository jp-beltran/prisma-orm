import { Request, Response } from "express";
import { prisma } from "@/prisma";
import { title } from "process";

class QuestionsController {
  async index(request: Request, response: Response) {
    const questions = await prisma.question.findMany({
      where: {
        title: {
          contains: request.query.title?.toString().trim(),
          mode: "insensitive",
        },
      },
      orderBy: {
        title: "desc",
      },
    });
    return response.json(questions);
  }
  async create(request: Request, response: Response) {
    const { title, content, user_id } = request.body;

    await prisma.question.create({
      data: {
        title,
        content,
        userId: user_id,
      },
    });
    return response.status(201).json();
  }
  async show(request: Request, response: Response) {
    return response.json;
  }
}

export { QuestionsController };

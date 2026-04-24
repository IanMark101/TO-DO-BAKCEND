import { Response } from "express";
import { AuthRequest } from "@/middlewares/auth.middleware";
import { TodoService } from "@/services/todo/todo.service";

export class TodoController {
  static async createTodo(req: AuthRequest, res: Response) {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ status: "error", message: "Title is required" });
    const result = await TodoService.create(req.user!.id, title, description);
    res.status(result.code).json(result);
  }

  static async getTodos(req: AuthRequest, res: Response) {
    const result = await TodoService.getAll(req.user!.id);
    res.status(result.code).json(result);
  }

  static async getTodoById(req: AuthRequest, res: Response) {
    const result = await TodoService.getById(req.user!.id, req.params.id as string);
    res.status(result.code).json(result);
  }

  static async updateTodo(req: AuthRequest, res: Response) {
    const { title, description, isCompleted } = req.body;
    const result = await TodoService.update(req.user!.id, req.params.id as string, title, description, isCompleted);
    res.status(result.code).json(result);
  }

  static async deleteTodo(req: AuthRequest, res: Response) {
    const result = await TodoService.delete(req.user!.id, req.params.id as string);
    res.status(result.code).json(result);
  }
}

import { Router } from "express";
import { TodoController } from "@/controllers/todo.controller";
import { requireAuth } from "@/middlewares/auth.middleware";

const router = Router();

router.use(requireAuth);

router.post("/", TodoController.createTodo);
router.get("/", TodoController.getTodos);
router.get("/:id", TodoController.getTodoById);
router.put("/:id", TodoController.updateTodo);
router.delete("/:id", TodoController.deleteTodo);

export default router;

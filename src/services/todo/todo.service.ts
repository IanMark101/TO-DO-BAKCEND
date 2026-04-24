import { TodoRepository } from "@/repositories/todo.repository";

export class TodoService {
    static async create(userId: string, title: string, description?: string) {
        const repo = new TodoRepository();
        const todo = await repo.create({ title, description, user: { connect: { id: userId } } });
        return { code: 201, status: "success", data: todo };
    }

    static async getAll(userId: string) {
        const repo = new TodoRepository();
        const todos = await repo.findAllByUserId(userId);
        return { code: 200, status: "success", data: todos };
    }

    static async getById(userId: string, todoId: string) {
        const repo = new TodoRepository();
        const todo = await repo.findByIdAndUserId(todoId, userId);
        if (!todo) return { code: 404, status: "error", message: "Todo not found" };
        return { code: 200, status: "success", data: todo };
    }

    static async update(userId: string, todoId: string, title?: string, description?: string, isCompleted?: boolean) {
        const repo = new TodoRepository();
        const todo = await repo.update(todoId, userId, { title, description, isCompleted });
        if (!todo) return { code: 404, status: "error", message: "Todo not found" };
        return { code: 200, status: "success", data: todo };
    }

    static async delete(userId: string, todoId: string) {
        const repo = new TodoRepository();
        const todo = await repo.delete(todoId, userId);
        if (!todo) return { code: 404, status: "error", message: "Todo not found" };
        return { code: 200, status: "success", message: "Todo deleted successfully" };
    }
}

import prisma from "@/lib/prisma";
import { Prisma } from "@/generated/prisma";

export class TodoRepository {
  async create(data: Prisma.TodoCreateInput) {
    return prisma.todo.create({ data });
  }

  async findAllByUserId(userId: string) {
    return prisma.todo.findMany({ 
      where: { userId }, 
      orderBy: { createdAt: 'desc' } 
    });
  }

  async findByIdAndUserId(id: string, userId: string) {
    return prisma.todo.findFirst({ where: { id, userId } });
  }

  async update(id: string, userId: string, data: Prisma.TodoUpdateInput) {
    const existing = await this.findByIdAndUserId(id, userId);
    if (!existing) return null;

    return prisma.todo.update({ where: { id }, data });
  }

  async delete(id: string, userId: string) {
    const existing = await this.findByIdAndUserId(id, userId);
    if (!existing) return null;
    
    return prisma.todo.delete({ where: { id } });
  }
}

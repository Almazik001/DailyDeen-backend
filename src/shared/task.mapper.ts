import type { Prisma } from '@prisma/client'

export const taskRelations = {
  category: true,
  status: true,
  priority: true,
} satisfies Prisma.TaskInclude

export type TaskWithRelations = Prisma.TaskGetPayload<{
  include: typeof taskRelations
}>

export function mapTask(task: TaskWithRelations) {
  return {
    id: task.id,
    title: task.title,
    description: task.description,
    dueDate: task.dueDate,
    imageUrl: task.imageUrl,
    userId: task.userId,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
    category: {
      id: task.category.id,
      name: task.category.name,
      createdAt: task.category.createdAt,
      updatedAt: task.category.updatedAt,
    },
    status: {
      id: task.status.id,
      name: task.status.name,
      createdAt: task.status.createdAt,
      updatedAt: task.status.updatedAt,
    },
    priority: {
      id: task.priority.id,
      name: task.priority.name,
      createdAt: task.priority.createdAt,
      updatedAt: task.priority.updatedAt,
    },
  }
}

import { db } from '../../config/db.js'
import { AppError } from '../../shared/app-error.js'
import { normalizeName, normalizeOptionalText } from '../../shared/normalizers.js'
import { mapTask, taskRelations } from '../../shared/task.mapper.js'
import type {
  CreateTaskInput,
  ListTasksQuery,
  UpdateTaskInput,
} from './tasks.types.js'

function toOptionalDate(value?: string | null) {
  if (!value) {
    return null
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    throw new AppError(400, 'Invalid due date')
  }

  return date
}

function isMyTasksView(query: ListTasksQuery) {
  return (
    query.view === 'my-tasks' ||
    normalizeName(query.categoryName ?? '').toLowerCase() === 'my tasks'
  )
}

async function assertTaskOwnership(taskId: string, userId: string) {
  const task = await db.task.findFirst({
    where: {
      id: taskId,
      userId,
    },
    include: taskRelations,
  })

  if (!task) {
    throw new AppError(404, 'Task not found')
  }

  return task
}

async function ensureReferencesExist(input: {
  categoryId?: string
  statusId?: string
  priorityId?: string
}) {
  const [category, status, priority] = await Promise.all([
    input.categoryId
      ? db.category.findUnique({ where: { id: input.categoryId } })
      : Promise.resolve(true),
    input.statusId
      ? db.status.findUnique({ where: { id: input.statusId } })
      : Promise.resolve(true),
    input.priorityId
      ? db.priority.findUnique({ where: { id: input.priorityId } })
      : Promise.resolve(true),
  ])

  if (!category) {
    throw new AppError(400, 'Category does not exist')
  }

  if (!status) {
    throw new AppError(400, 'Status does not exist')
  }

  if (!priority) {
    throw new AppError(400, 'Priority does not exist')
  }
}

export async function listTasks(userId: string, query: ListTasksQuery) {
  const showAllUserTasks = isMyTasksView(query)

  const tasks = await db.task.findMany({
    where: {
      userId,
      categoryId: query.categoryId,
      statusId: query.statusId,
      priorityId: query.priorityId,
      category: !showAllUserTasks && query.categoryName
        ? {
            name: {
              equals: normalizeName(query.categoryName),
              mode: 'insensitive',
            },
          }
        : undefined,
    },
    include: taskRelations,
    orderBy: {
      createdAt: 'desc',
    },
  })

  return tasks.map(mapTask)
}

export async function getTaskById(userId: string, taskId: string) {
  const task = await assertTaskOwnership(taskId, userId)
  return mapTask(task)
}

export async function createTask(userId: string, input: CreateTaskInput) {
  await ensureReferencesExist(input)

  const task = await db.task.create({
    data: {
      title: normalizeName(input.title),
      description: normalizeName(input.description),
      categoryId: input.categoryId,
      statusId: input.statusId,
      priorityId: input.priorityId,
      userId,
      dueDate: toOptionalDate(input.dueDate),
      imageUrl: normalizeOptionalText(input.imageUrl),
    },
    include: taskRelations,
  })

  return mapTask(task)
}

export async function updateTask(
  userId: string,
  taskId: string,
  input: UpdateTaskInput,
) {
  await assertTaskOwnership(taskId, userId)
  await ensureReferencesExist(input)

  const task = await db.task.update({
    where: { id: taskId },
    data: {
      title: input.title ? normalizeName(input.title) : undefined,
      description: input.description
        ? normalizeName(input.description)
        : undefined,
      categoryId: input.categoryId,
      statusId: input.statusId,
      priorityId: input.priorityId,
      dueDate:
        input.dueDate !== undefined ? toOptionalDate(input.dueDate) : undefined,
      imageUrl:
        input.imageUrl !== undefined
          ? normalizeOptionalText(input.imageUrl)
          : undefined,
    },
    include: taskRelations,
  })

  return mapTask(task)
}

export async function completeTask(userId: string, taskId: string) {
  await assertTaskOwnership(taskId, userId)

  const completedStatus = await db.status.findFirst({
    where: {
      name: {
        equals: 'Completed',
        mode: 'insensitive',
      },
    },
  })

  if (!completedStatus) {
    throw new AppError(500, 'Completed status is not configured')
  }

  const task = await db.task.update({
    where: { id: taskId },
    data: {
      statusId: completedStatus.id,
    },
    include: taskRelations,
  })

  return mapTask(task)
}

export async function deleteTask(userId: string, taskId: string) {
  await assertTaskOwnership(taskId, userId)

  await db.task.delete({
    where: { id: taskId },
  })
}

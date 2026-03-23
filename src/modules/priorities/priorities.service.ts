import type { Priority } from '@prisma/client'
import { db } from '../../config/db.js'
import { AppError } from '../../shared/app-error.js'
import { normalizeName } from '../../shared/normalizers.js'
import type {
  CreatePriorityInput,
  PriorityDto,
  UpdatePriorityInput,
} from './priorities.types.js'

function toPriorityDto(priority: Priority): PriorityDto {
  return {
    id: priority.id,
    name: priority.name,
    createdAt: priority.createdAt,
    updatedAt: priority.updatedAt,
  }
}

async function ensureUniquePriorityName(name: string, excludedId?: string) {
  const existingPriority = await db.priority.findFirst({
    where: {
      name: {
        equals: normalizeName(name),
        mode: 'insensitive',
      },
      id: excludedId ? { not: excludedId } : undefined,
    },
  })

  if (existingPriority) {
    throw new AppError(409, 'Priority name is already in use')
  }
}

async function getPriorityRecord(priorityId: string) {
  const priority = await db.priority.findUnique({
    where: { id: priorityId },
  })

  if (!priority) {
    throw new AppError(404, 'Priority not found')
  }

  return priority
}

export async function listPriorities() {
  const priorities = await db.priority.findMany({
    orderBy: { createdAt: 'asc' },
  })

  return priorities.map(toPriorityDto)
}

export async function createPriority(input: CreatePriorityInput) {
  await ensureUniquePriorityName(input.name)

  const priority = await db.priority.create({
    data: {
      name: normalizeName(input.name),
    },
  })

  return toPriorityDto(priority)
}

export async function updatePriority(
  priorityId: string,
  input: UpdatePriorityInput,
) {
  await getPriorityRecord(priorityId)
  await ensureUniquePriorityName(input.name, priorityId)

  const priority = await db.priority.update({
    where: { id: priorityId },
    data: {
      name: normalizeName(input.name),
    },
  })

  return toPriorityDto(priority)
}

export async function deletePriority(priorityId: string) {
  await getPriorityRecord(priorityId)

  const linkedTasksCount = await db.task.count({
    where: { priorityId },
  })

  if (linkedTasksCount > 0) {
    throw new AppError(409, 'Cannot delete priority because it is used by tasks')
  }

  await db.priority.delete({
    where: { id: priorityId },
  })
}

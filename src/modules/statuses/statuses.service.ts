import type { Status } from '@prisma/client'
import { db } from '../../config/db.js'
import { AppError } from '../../shared/app-error.js'
import { normalizeName } from '../../shared/normalizers.js'
import type {
  CreateStatusInput,
  StatusDto,
  UpdateStatusInput,
} from './statuses.types.js'

function toStatusDto(status: Status): StatusDto {
  return {
    id: status.id,
    name: status.name,
    createdAt: status.createdAt,
    updatedAt: status.updatedAt,
  }
}

async function ensureUniqueStatusName(name: string, excludedId?: string) {
  const existingStatus = await db.status.findFirst({
    where: {
      name: {
        equals: normalizeName(name),
        mode: 'insensitive',
      },
      id: excludedId ? { not: excludedId } : undefined,
    },
  })

  if (existingStatus) {
    throw new AppError(409, 'Status name is already in use')
  }
}

async function getStatusRecord(statusId: string) {
  const status = await db.status.findUnique({
    where: { id: statusId },
  })

  if (!status) {
    throw new AppError(404, 'Status not found')
  }

  return status
}

export async function listStatuses() {
  const statuses = await db.status.findMany({
    orderBy: { createdAt: 'asc' },
  })

  return statuses.map(toStatusDto)
}

export async function createStatus(input: CreateStatusInput) {
  await ensureUniqueStatusName(input.name)

  const status = await db.status.create({
    data: {
      name: normalizeName(input.name),
    },
  })

  return toStatusDto(status)
}

export async function updateStatus(statusId: string, input: UpdateStatusInput) {
  await getStatusRecord(statusId)
  await ensureUniqueStatusName(input.name, statusId)

  const status = await db.status.update({
    where: { id: statusId },
    data: {
      name: normalizeName(input.name),
    },
  })

  return toStatusDto(status)
}

export async function deleteStatus(statusId: string) {
  await getStatusRecord(statusId)

  const linkedTasksCount = await db.task.count({
    where: { statusId },
  })

  if (linkedTasksCount > 0) {
    throw new AppError(409, 'Cannot delete status because it is used by tasks')
  }

  await db.status.delete({
    where: { id: statusId },
  })
}

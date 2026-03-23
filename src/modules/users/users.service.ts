import type { User } from '@prisma/client'
import { db } from '../../config/db.js'
import { AppError } from '../../shared/app-error.js'
import {
  normalizeEmail,
  normalizeName,
  normalizeOptionalText,
} from '../../shared/normalizers.js'
import type { UpdateCurrentUserInput, UserDto } from './users.types.js'

function toUserDto(user: User): UserDto {
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    username: user.username,
    email: user.email,
    contactNumber: user.contactNumber,
    position: user.position,
    avatarUrl: user.avatarUrl,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  }
}

async function getUserRecord(userId: string) {
  const user = await db.user.findUnique({
    where: { id: userId },
  })

  if (!user) {
    throw new AppError(404, 'User not found')
  }

  return user
}

export async function getCurrentUser(userId: string) {
  const user = await getUserRecord(userId)
  return toUserDto(user)
}

export async function updateCurrentUser(
  userId: string,
  input: UpdateCurrentUserInput,
) {
  await getUserRecord(userId)

  const normalizedEmail = input.email ? normalizeEmail(input.email) : undefined

  if (normalizedEmail) {
    const existingEmailOwner = await db.user.findFirst({
      where: {
        email: normalizedEmail,
        id: { not: userId },
      },
    })

    if (existingEmailOwner) {
      throw new AppError(409, 'Email is already in use')
    }
  }

  const updatedUser = await db.user.update({
    where: { id: userId },
    data: {
      firstName: input.firstName ? normalizeName(input.firstName) : undefined,
      lastName: input.lastName ? normalizeName(input.lastName) : undefined,
      email: normalizedEmail,
      contactNumber:
        input.contactNumber !== undefined
          ? normalizeOptionalText(input.contactNumber)
          : undefined,
      position:
        input.position !== undefined
          ? normalizeOptionalText(input.position)
          : undefined,
      avatarUrl:
        input.avatarUrl !== undefined
          ? normalizeOptionalText(input.avatarUrl)
          : undefined,
    },
  })

  return toUserDto(updatedUser)
}

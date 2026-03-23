import { db } from '../../config/db.js'
import { AppError } from '../../shared/app-error.js'
import {
  normalizeBirthDate,
  normalizeEmail,
  normalizeName,
} from '../../shared/normalizers.js'
import { comparePassword, hashPassword } from '../../utils/password.js'
import { signToken } from '../../utils/token.js'
import { ensureBirthdayNotificationsForUser } from '../notifications/notifications.service.js'
import { getCurrentUser } from '../users/users.service.js'
import type { AuthResponse, LoginInput, RegisterInput } from './auth.types.js'

async function assertUserUniqueness(email: string, username: string) {
  const existingUser = await db.user.findFirst({
    where: {
      OR: [
        { email: normalizeEmail(email) },
        { username: normalizeName(username) },
      ],
    },
  })

  if (!existingUser) {
    return
  }

  if (existingUser.email === normalizeEmail(email)) {
    throw new AppError(409, 'Email is already in use')
  }

  throw new AppError(409, 'Username is already in use')
}

export async function register(input: RegisterInput): Promise<AuthResponse> {
  await assertUserUniqueness(input.email, input.username)

  let birthDate: Date | null = null

  if (input.birthDate && input.birthDate.trim().length > 0) {
    try {
      birthDate = normalizeBirthDate(input.birthDate)
    } catch {
      throw new AppError(400, 'Birth date is invalid')
    }
  }

  const user = await db.user.create({
    data: {
      firstName: normalizeName(input.firstName),
      lastName: normalizeName(input.lastName),
      username: normalizeName(input.username),
      email: normalizeEmail(input.email),
      passwordHash: await hashPassword(input.password),
      birthDate,
    },
  })

  await ensureBirthdayNotificationsForUser(user.id)

  return {
    user: await getCurrentUser(user.id),
    token: signToken(user.id),
  }
}

export async function login(input: LoginInput): Promise<AuthResponse> {
  const normalizedLogin = input.login.trim()

  const user = await db.user.findFirst({
    where: {
      OR: [
        { username: normalizedLogin },
        { email: normalizeEmail(normalizedLogin) },
      ],
    },
  })

  if (!user) {
    throw new AppError(401, 'Invalid credentials')
  }

  const isPasswordValid = await comparePassword(input.password, user.passwordHash)

  if (!isPasswordValid) {
    throw new AppError(401, 'Invalid credentials')
  }

  await ensureBirthdayNotificationsForUser(user.id)

  return {
    user: await getCurrentUser(user.id),
    token: signToken(user.id),
  }
}

export function getMe(userId: string) {
  return getCurrentUser(userId)
}

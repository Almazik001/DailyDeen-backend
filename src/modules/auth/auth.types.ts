import type { UserDto } from '../users/users.types.js'

export type RegisterInput = {
  firstName: string
  lastName: string
  username: string
  email: string
  password: string
  birthDate?: string | null
}

export type LoginInput = {
  login: string
  password: string
}

export type AuthResponse = {
  user: UserDto
  token: string
}

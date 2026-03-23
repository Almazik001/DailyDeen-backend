import { z } from 'zod'

const optionalNullableString = z.string().trim().optional().nullable()

export const registerBodySchema = z
  .object({
    firstName: z.string().trim().min(1),
    lastName: z.string().trim().min(1),
    username: z.string().trim().min(3),
    email: z.string().trim().email(),
    password: z.string().min(6),
    birthDate: optionalNullableString,
    dateOfBirth: optionalNullableString,
    birthday: optionalNullableString,
  })
  .transform((value) => ({
    firstName: value.firstName,
    lastName: value.lastName,
    username: value.username,
    email: value.email,
    password: value.password,
    birthDate: value.birthDate ?? value.dateOfBirth ?? value.birthday,
  }))

const optionalLoginSchema = z.string().trim().min(1).optional()

export const loginBodySchema = z
  .object({
    login: optionalLoginSchema,
    username: optionalLoginSchema,
    email: optionalLoginSchema,
    password: z.string().min(1),
  })
  .refine(
    (value) =>
      Boolean(value.login ?? value.username ?? value.email),
    {
      message: 'login, username, or email is required',
      path: ['login'],
    },
  )
  .transform((value) => ({
    login: value.login ?? value.username ?? value.email ?? '',
    password: value.password,
  }))

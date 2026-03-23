import { z } from 'zod'

const optionalNullableString = z.string().trim().optional().nullable()

export const updateCurrentUserBodySchema = z
  .object({
    firstName: z.string().trim().min(1).optional(),
    lastName: z.string().trim().min(1).optional(),
    email: z.string().trim().email().optional(),
    birthDate: optionalNullableString,
    dateOfBirth: optionalNullableString,
    birthday: optionalNullableString,
    contactNumber: optionalNullableString,
    position: optionalNullableString,
    avatarUrl: optionalNullableString,
  })
  .transform((value) => ({
    firstName: value.firstName,
    lastName: value.lastName,
    email: value.email,
    birthDate: value.birthDate ?? value.dateOfBirth ?? value.birthday,
    contactNumber: value.contactNumber,
    position: value.position,
    avatarUrl: value.avatarUrl,
  }))

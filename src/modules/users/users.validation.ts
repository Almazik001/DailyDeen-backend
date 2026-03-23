import { z } from 'zod'

export const updateCurrentUserBodySchema = z.object({
  firstName: z.string().trim().min(1).optional(),
  lastName: z.string().trim().min(1).optional(),
  email: z.string().trim().email().optional(),
  contactNumber: z.string().trim().optional().nullable(),
  position: z.string().trim().optional().nullable(),
  avatarUrl: z.string().trim().optional().nullable(),
})

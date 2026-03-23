import { z } from 'zod'

export const categoryBodySchema = z.object({
  name: z.string().trim().min(1),
})

export const categoryParamsSchema = z.object({
  id: z.string().trim().min(1),
})

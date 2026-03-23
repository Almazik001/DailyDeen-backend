import { z } from 'zod'

export const priorityBodySchema = z.object({
  name: z.string().trim().min(1),
})

export const priorityParamsSchema = z.object({
  id: z.string().trim().min(1),
})

import { z } from 'zod'

export const statusBodySchema = z.object({
  name: z.string().trim().min(1),
})

export const statusParamsSchema = z.object({
  id: z.string().trim().min(1),
})

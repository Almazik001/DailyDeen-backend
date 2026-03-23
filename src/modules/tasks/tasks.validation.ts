import { z } from 'zod'

const optionalNullableString = z.string().trim().optional().nullable()

export const taskBodySchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  categoryId: z.string().trim().min(1),
  statusId: z.string().trim().min(1),
  priorityId: z.string().trim().min(1),
  dueDate: optionalNullableString,
  imageUrl: optionalNullableString,
})

export const updateTaskBodySchema = taskBodySchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  {
    message: 'At least one field must be provided',
  },
)

export const taskParamsSchema = z.object({
  id: z.string().trim().min(1),
})

export const listTasksQuerySchema = z.object({
  categoryId: z.string().trim().optional(),
  categoryName: z.string().trim().optional(),
  view: z.enum(['my-tasks']).optional(),
  statusId: z.string().trim().optional(),
  priorityId: z.string().trim().optional(),
})

export type ListTasksQuery = {
  categoryId?: string
  categoryName?: string
  view?: 'my-tasks'
  statusId?: string
  priorityId?: string
}

export type CreateTaskInput = {
  title: string
  description: string
  categoryId: string
  statusId: string
  priorityId: string
  dueDate?: string | null
  imageUrl?: string | null
}

export type UpdateTaskInput = {
  title?: string
  description?: string
  categoryId?: string
  statusId?: string
  priorityId?: string
  dueDate?: string | null
  imageUrl?: string | null
}

export type PriorityDto = {
  id: string
  name: string
  createdAt: Date
  updatedAt: Date
}

export type CreatePriorityInput = {
  name: string
}

export type UpdatePriorityInput = CreatePriorityInput

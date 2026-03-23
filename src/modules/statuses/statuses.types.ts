export type StatusDto = {
  id: string
  name: string
  createdAt: Date
  updatedAt: Date
}

export type CreateStatusInput = {
  name: string
}

export type UpdateStatusInput = CreateStatusInput

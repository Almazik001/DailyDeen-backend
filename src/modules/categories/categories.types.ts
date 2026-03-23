export type CategoryDto = {
  id: string
  name: string
  createdAt: Date
  updatedAt: Date
}

export type CreateCategoryInput = {
  name: string
}

export type UpdateCategoryInput = CreateCategoryInput

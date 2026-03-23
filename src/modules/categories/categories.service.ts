import type { Category } from '@prisma/client'
import { db } from '../../config/db.js'
import { AppError } from '../../shared/app-error.js'
import { normalizeName } from '../../shared/normalizers.js'
import type {
  CategoryDto,
  CreateCategoryInput,
  UpdateCategoryInput,
} from './categories.types.js'

function toCategoryDto(category: Category): CategoryDto {
  return {
    id: category.id,
    name: category.name,
    createdAt: category.createdAt,
    updatedAt: category.updatedAt,
  }
}

async function ensureUniqueCategoryName(name: string, excludedId?: string) {
  const existingCategory = await db.category.findFirst({
    where: {
      name: {
        equals: normalizeName(name),
        mode: 'insensitive',
      },
      id: excludedId ? { not: excludedId } : undefined,
    },
  })

  if (existingCategory) {
    throw new AppError(409, 'Category name is already in use')
  }
}

async function getCategoryRecord(categoryId: string) {
  const category = await db.category.findUnique({
    where: { id: categoryId },
  })

  if (!category) {
    throw new AppError(404, 'Category not found')
  }

  return category
}

export async function listCategories() {
  const categories = await db.category.findMany({
    orderBy: { createdAt: 'asc' },
  })

  return categories.map(toCategoryDto)
}

export async function createCategory(input: CreateCategoryInput) {
  await ensureUniqueCategoryName(input.name)

  const category = await db.category.create({
    data: {
      name: normalizeName(input.name),
    },
  })

  return toCategoryDto(category)
}

export async function updateCategory(
  categoryId: string,
  input: UpdateCategoryInput,
) {
  await getCategoryRecord(categoryId)
  await ensureUniqueCategoryName(input.name, categoryId)

  const category = await db.category.update({
    where: { id: categoryId },
    data: {
      name: normalizeName(input.name),
    },
  })

  return toCategoryDto(category)
}

export async function deleteCategory(categoryId: string) {
  await getCategoryRecord(categoryId)

  const linkedTasksCount = await db.task.count({
    where: { categoryId },
  })

  if (linkedTasksCount > 0) {
    throw new AppError(409, 'Cannot delete category because it is used by tasks')
  }

  await db.category.delete({
    where: { id: categoryId },
  })
}

import type { Request, Response } from 'express'
import * as categoriesService from './categories.service.js'

function getParamId(req: Request) {
  return String(req.params.id)
}

export async function listCategoriesController(_req: Request, res: Response) {
  const categories = await categoriesService.listCategories()
  res.json({ categories })
}

export async function createCategoryController(req: Request, res: Response) {
  const category = await categoriesService.createCategory(req.body)
  res.status(201).json({ category })
}

export async function updateCategoryController(req: Request, res: Response) {
  const category = await categoriesService.updateCategory(getParamId(req), req.body)
  res.json({ category })
}

export async function deleteCategoryController(req: Request, res: Response) {
  await categoriesService.deleteCategory(getParamId(req))
  res.status(204).send()
}

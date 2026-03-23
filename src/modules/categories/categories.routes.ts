import { Router } from 'express'
import { authMiddleware } from '../../middlewares/auth.middleware.js'
import { validateRequest } from '../../middlewares/validate-request.middleware.js'
import { asyncHandler } from '../../shared/async-handler.js'
import {
  createCategoryController,
  deleteCategoryController,
  listCategoriesController,
  updateCategoryController,
} from './categories.controller.js'
import {
  categoryBodySchema,
  categoryParamsSchema,
} from './categories.validation.js'

const router = Router()

router.use(authMiddleware)

router.get('/', asyncHandler(listCategoriesController))
router.post(
  '/',
  validateRequest({ body: categoryBodySchema }),
  asyncHandler(createCategoryController),
)
router.patch(
  '/:id',
  validateRequest({
    params: categoryParamsSchema,
    body: categoryBodySchema,
  }),
  asyncHandler(updateCategoryController),
)
router.delete(
  '/:id',
  validateRequest({ params: categoryParamsSchema }),
  asyncHandler(deleteCategoryController),
)

export default router

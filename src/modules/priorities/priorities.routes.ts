import { Router } from 'express'
import { authMiddleware } from '../../middlewares/auth.middleware.js'
import { validateRequest } from '../../middlewares/validate-request.middleware.js'
import { asyncHandler } from '../../shared/async-handler.js'
import {
  createPriorityController,
  deletePriorityController,
  listPrioritiesController,
  updatePriorityController,
} from './priorities.controller.js'
import {
  priorityBodySchema,
  priorityParamsSchema,
} from './priorities.validation.js'

const router = Router()

router.use(authMiddleware)

router.get('/', asyncHandler(listPrioritiesController))
router.post(
  '/',
  validateRequest({ body: priorityBodySchema }),
  asyncHandler(createPriorityController),
)
router.patch(
  '/:id',
  validateRequest({
    params: priorityParamsSchema,
    body: priorityBodySchema,
  }),
  asyncHandler(updatePriorityController),
)
router.delete(
  '/:id',
  validateRequest({ params: priorityParamsSchema }),
  asyncHandler(deletePriorityController),
)

export default router

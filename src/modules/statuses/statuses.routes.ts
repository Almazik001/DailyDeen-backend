import { Router } from 'express'
import { authMiddleware } from '../../middlewares/auth.middleware.js'
import { validateRequest } from '../../middlewares/validate-request.middleware.js'
import { asyncHandler } from '../../shared/async-handler.js'
import {
  createStatusController,
  deleteStatusController,
  listStatusesController,
  updateStatusController,
} from './statuses.controller.js'
import { statusBodySchema, statusParamsSchema } from './statuses.validation.js'

const router = Router()

router.use(authMiddleware)

router.get('/', asyncHandler(listStatusesController))
router.post(
  '/',
  validateRequest({ body: statusBodySchema }),
  asyncHandler(createStatusController),
)
router.patch(
  '/:id',
  validateRequest({
    params: statusParamsSchema,
    body: statusBodySchema,
  }),
  asyncHandler(updateStatusController),
)
router.delete(
  '/:id',
  validateRequest({ params: statusParamsSchema }),
  asyncHandler(deleteStatusController),
)

export default router

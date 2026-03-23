import { Router } from 'express'
import { authMiddleware } from '../../middlewares/auth.middleware.js'
import { validateRequest } from '../../middlewares/validate-request.middleware.js'
import { asyncHandler } from '../../shared/async-handler.js'
import { updateCurrentUserController } from './users.controller.js'
import { updateCurrentUserBodySchema } from './users.validation.js'

const router = Router()

router.patch(
  '/me',
  authMiddleware,
  validateRequest({ body: updateCurrentUserBodySchema }),
  asyncHandler(updateCurrentUserController),
)

export default router

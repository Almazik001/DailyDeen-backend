import { Router } from 'express'
import { authMiddleware } from '../../middlewares/auth.middleware.js'
import { validateRequest } from '../../middlewares/validate-request.middleware.js'
import { asyncHandler } from '../../shared/async-handler.js'
import {
  loginController,
  meController,
  registerController,
} from './auth.controller.js'
import { loginBodySchema, registerBodySchema } from './auth.validation.js'

const router = Router()

router.post(
  '/register',
  validateRequest({ body: registerBodySchema }),
  asyncHandler(registerController),
)

router.post(
  '/login',
  validateRequest({ body: loginBodySchema }),
  asyncHandler(loginController),
)

router.get('/me', authMiddleware, asyncHandler(meController))

export default router

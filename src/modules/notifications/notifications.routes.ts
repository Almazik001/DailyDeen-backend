import { Router } from 'express'
import { authMiddleware } from '../../middlewares/auth.middleware.js'
import { validateRequest } from '../../middlewares/validate-request.middleware.js'
import { asyncHandler } from '../../shared/async-handler.js'
import {
  listNotificationsController,
  markAllNotificationsAsReadController,
  markNotificationAsReadController,
} from './notifications.controller.js'
import { notificationParamsSchema } from './notifications.validation.js'

const router = Router()

router.use(authMiddleware)

router.get('/', asyncHandler(listNotificationsController))
router.patch('/read-all', asyncHandler(markAllNotificationsAsReadController))
router.patch(
  '/:id/read',
  validateRequest({ params: notificationParamsSchema }),
  asyncHandler(markNotificationAsReadController),
)

export default router

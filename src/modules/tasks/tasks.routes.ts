import { Router } from 'express'
import { authMiddleware } from '../../middlewares/auth.middleware.js'
import { validateRequest } from '../../middlewares/validate-request.middleware.js'
import { asyncHandler } from '../../shared/async-handler.js'
import {
  completeTaskController,
  createTaskController,
  deleteTaskController,
  getTaskController,
  listTasksController,
  updateTaskController,
} from './tasks.controller.js'
import {
  listTasksQuerySchema,
  taskBodySchema,
  taskParamsSchema,
  updateTaskBodySchema,
} from './tasks.validation.js'

const router = Router()

router.use(authMiddleware)

router.get(
  '/',
  validateRequest({ query: listTasksQuerySchema }),
  asyncHandler(listTasksController),
)
router.get(
  '/:id',
  validateRequest({ params: taskParamsSchema }),
  asyncHandler(getTaskController),
)
router.post(
  '/',
  validateRequest({ body: taskBodySchema }),
  asyncHandler(createTaskController),
)
router.patch(
  '/:id/complete',
  validateRequest({
    params: taskParamsSchema,
  }),
  asyncHandler(completeTaskController),
)
router.patch(
  '/:id',
  validateRequest({
    params: taskParamsSchema,
    body: updateTaskBodySchema,
  }),
  asyncHandler(updateTaskController),
)
router.delete(
  '/:id',
  validateRequest({ params: taskParamsSchema }),
  asyncHandler(deleteTaskController),
)

export default router

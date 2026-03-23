import cors from 'cors'
import express from 'express'
import { env } from '../config/env.js'
import authRoutes from '../modules/auth/auth.routes.js'
import usersRoutes from '../modules/users/users.routes.js'
import tasksRoutes from '../modules/tasks/tasks.routes.js'
import categoriesRoutes from '../modules/categories/categories.routes.js'
import statusesRoutes from '../modules/statuses/statuses.routes.js'
import prioritiesRoutes from '../modules/priorities/priorities.routes.js'
import notificationsRoutes from '../modules/notifications/notifications.routes.js'
import { errorMiddleware } from '../middlewares/error.middleware.js'
import { notFoundMiddleware } from '../middlewares/not-found.middleware.js'

export const app = express()

app.use(
  cors({
    origin: env.CLIENT_ORIGIN,
  }),
)
app.use(express.json({ limit: '10mb' }))

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/users', usersRoutes)
app.use('/api/tasks', tasksRoutes)
app.use('/api/categories', categoriesRoutes)
app.use('/api/statuses', statusesRoutes)
app.use('/api/priorities', prioritiesRoutes)
app.use('/api/notifications', notificationsRoutes)

app.use(notFoundMiddleware)
app.use(errorMiddleware)

import type { Request, Response } from 'express'
import * as tasksService from './tasks.service.js'
import type { ListTasksQuery } from './tasks.types.js'

export async function listTasksController(
  req: Request,
  res: Response,
) {
  const tasks = await tasksService.listTasks(req.userId!, req.query as ListTasksQuery)
  res.json({ tasks })
}

export async function getTaskController(req: Request, res: Response) {
  const task = await tasksService.getTaskById(req.userId!, String(req.params.id))
  res.json({ task })
}

export async function createTaskController(
  req: Request,
  res: Response,
) {
  const task = await tasksService.createTask(req.userId!, req.body)
  res.status(201).json({ task })
}

export async function updateTaskController(
  req: Request,
  res: Response,
) {
  const task = await tasksService.updateTask(
    req.userId!,
    String(req.params.id),
    req.body,
  )
  res.json({ task })
}

export async function completeTaskController(
  req: Request,
  res: Response,
) {
  const task = await tasksService.completeTask(
    req.userId!,
    String(req.params.id),
  )
  res.json({ task })
}

export async function deleteTaskController(
  req: Request,
  res: Response,
) {
  await tasksService.deleteTask(req.userId!, String(req.params.id))
  res.status(204).send()
}

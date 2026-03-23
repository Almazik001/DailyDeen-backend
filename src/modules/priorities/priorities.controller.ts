import type { Request, Response } from 'express'
import * as prioritiesService from './priorities.service.js'

function getParamId(req: Request) {
  return String(req.params.id)
}

export async function listPrioritiesController(_req: Request, res: Response) {
  const priorities = await prioritiesService.listPriorities()
  res.json({ priorities })
}

export async function createPriorityController(req: Request, res: Response) {
  const priority = await prioritiesService.createPriority(req.body)
  res.status(201).json({ priority })
}

export async function updatePriorityController(req: Request, res: Response) {
  const priority = await prioritiesService.updatePriority(getParamId(req), req.body)
  res.json({ priority })
}

export async function deletePriorityController(req: Request, res: Response) {
  await prioritiesService.deletePriority(getParamId(req))
  res.status(204).send()
}

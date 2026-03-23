import type { Request, Response } from 'express'
import * as statusesService from './statuses.service.js'

function getParamId(req: Request) {
  return String(req.params.id)
}

export async function listStatusesController(_req: Request, res: Response) {
  const statuses = await statusesService.listStatuses()
  res.json({ statuses })
}

export async function createStatusController(req: Request, res: Response) {
  const status = await statusesService.createStatus(req.body)
  res.status(201).json({ status })
}

export async function updateStatusController(req: Request, res: Response) {
  const status = await statusesService.updateStatus(getParamId(req), req.body)
  res.json({ status })
}

export async function deleteStatusController(req: Request, res: Response) {
  await statusesService.deleteStatus(getParamId(req))
  res.status(204).send()
}

import type { Request, Response } from 'express'
import * as notificationsService from './notifications.service.js'

export async function listNotificationsController(
  req: Request,
  res: Response,
) {
  const result = await notificationsService.listNotifications(req.userId!)
  res.json(result)
}

export async function markNotificationAsReadController(
  req: Request,
  res: Response,
) {
  const notification = await notificationsService.markNotificationAsRead(
    req.userId!,
    String(req.params.id),
  )

  res.json({ notification })
}

export async function markAllNotificationsAsReadController(
  req: Request,
  res: Response,
) {
  const count = await notificationsService.markAllNotificationsAsRead(
    req.userId!,
  )

  res.json({ count })
}

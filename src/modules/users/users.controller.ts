import type { Request, Response } from 'express'
import * as usersService from './users.service.js'

export async function updateCurrentUserController(
  req: Request,
  res: Response,
) {
  const user = await usersService.updateCurrentUser(req.userId!, req.body)

  res.json({ user })
}

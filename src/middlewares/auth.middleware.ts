import type { NextFunction, Request, Response } from 'express'
import { verifyToken } from '../utils/token.js'
import { AppError } from '../shared/app-error.js'

export function authMiddleware(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization

  if (!authHeader?.startsWith('Bearer ')) {
    return next(new AppError(401, 'Authorization token is missing'))
  }

  const token = authHeader.slice('Bearer '.length)
  const payload = verifyToken(token)

  req.userId = payload.sub
  return next()
}

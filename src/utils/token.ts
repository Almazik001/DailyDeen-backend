import jwt, { type JwtPayload } from 'jsonwebtoken'
import { env } from '../config/env.js'
import { AppError } from '../shared/app-error.js'

export function signToken(userId: string) {
  return jwt.sign({ sub: userId }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'],
  })
}

export function verifyToken(token: string) {
  try {
    const payload = jwt.verify(token, env.JWT_SECRET)

    if (typeof payload === 'string' || !payload.sub) {
      throw new AppError(401, 'Invalid authorization token')
    }

    return payload as JwtPayload & { sub: string }
  } catch {
    throw new AppError(401, 'Invalid authorization token')
  }
}

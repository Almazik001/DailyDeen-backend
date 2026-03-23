import { PrismaClient } from '@prisma/client'

declare global {
  var __dailyDeenPrisma__: PrismaClient | undefined
}

export const db =
  globalThis.__dailyDeenPrisma__ ??
  new PrismaClient({
    log: ['error', 'warn'],
  })

if (process.env.NODE_ENV !== 'production') {
  globalThis.__dailyDeenPrisma__ = db
}

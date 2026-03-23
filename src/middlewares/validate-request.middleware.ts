import type { NextFunction, Request, Response } from 'express'
import type { AnyZodObject, ZodType } from 'zod'

type RequestSchema = {
  body?: ZodType
  params?: AnyZodObject
  query?: AnyZodObject
}

export function validateRequest(schema: RequestSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (schema.body) {
      req.body = schema.body.parse(req.body)
    }

    if (schema.params) {
      req.params = schema.params.parse(req.params)
    }

    if (schema.query) {
      req.query = schema.query.parse(req.query)
    }

    next()
  }
}

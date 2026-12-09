// Энэ файл request body, params, query-г Zod schema-аар шалгах middleware.

import type { Request, Response, NextFunction } from "express";
import type { z } from "zod";
import { sendValidationError } from "../utils/apiResponse.js";

export interface ValidatedRequest<T = Record<string, unknown>> extends Request {
  validated?: T;
}

/**
 * Request validation middleware factory
 * Schema-д body, params, query талбарууд байж болно
 */
export function validateRequest<T extends z.ZodTypeAny>(schema: T) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      const errors = result.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("; ");
      sendValidationError(res, errors);
      return;
    }

    const parsed = result.data as { body?: unknown };
    if (parsed.body !== undefined) {
      req.body = parsed.body;
    }
    (req as ValidatedRequest<z.infer<T>>).validated = result.data;
    next();
  };
}

// Энэ файл бүх алдаануудыг төвлөрсөн байдлаар барьж, стандарт форматтай JSON response буцаана.

import type { Request, Response, NextFunction } from "express";
import {
  sendError,
  sendForbidden,
  sendNotFound,
  sendServerError,
  sendValidationError,
} from "../utils/apiResponse.js";

/**
 * 404 Not Found handler - тохирох route олдоогүй үед
 */
export function notFoundHandler(request: Request, response: Response): void {
  sendNotFound(response, `No route found for ${request.method} ${request.path}.`);
}

/**
 * Global error handler - Express-ийн 4 параметртэй алдаа барих middleware
 */
export function errorHandler(
  error: Error,
  request: Request,
  response: Response,
  _next: NextFunction
): void {
  console.error("❌ Error:", {
    name: error.name,
    message: error.message,
    path: request.path,
    method: request.method,
    stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
  });

  // Буруу JSON body (express.json parser)
  if (error instanceof SyntaxError && (error as { status?: number }).status === 400) {
    sendError(response, "INVALID_JSON", "Malformed JSON request body.", 400);
    return;
  }

  // Zod validation error
  if (error.name === "ZodError") {
    sendValidationError(response, error.message);
    return;
  }

  // Prisma known error codes
  if (error.name === "PrismaClientKnownRequestError") {
    const prismaError = error as Error & { code?: string };
    if (prismaError.code === "P2002") {
      sendError(response, "DUPLICATE_ENTRY", "This record already exists.", 409);
      return;
    }
    if (prismaError.code === "P2025") {
      sendNotFound(response, "Record not found.");
      return;
    }
  }

  // Prisma validation / initialization errors
  if (error.name === "PrismaClientValidationError") {
    sendValidationError(response, "Invalid database query parameters.");
    return;
  }

  // HTTP 4xx алдаатай custom error (жишээ нь CORS 403)
  if ("status" in error && typeof (error as { status?: unknown }).status === "number") {
    const status = (error as { status: number }).status;
    if (status === 403) {
      sendForbidden(response, error.message);
      return;
    }
    if (status >= 400 && status < 500) {
      sendError(response, "REQUEST_ERROR", error.message, status);
      return;
    }
  }

  sendServerError(response);
}

// Энэ файл Clerk authentication middleware болон helper функцуудыг тохируулна.

import { getAuth } from "@clerk/express";
import type { Request, Response, NextFunction } from "express";
import { sendUnauthorized } from "../utils/apiResponse.js";

/**
 * Auth шаардах middleware - clerkMiddleware() ажилласны дараа userId шалгаж,
 * нэвтрээгүй бол redirect биш 401 JSON response буцаана.
 */
export function authRequired(
  request: Request,
  response: Response,
  next: NextFunction
): void {
  const { userId } = getAuth(request);

  if (!userId) {
    sendUnauthorized(response, "Authentication required. Please sign in.");
    return;
  }

  next();
}

/**
 * Request-оос Clerk user ID авах helper
 */
export function getClerkUserId(request: Request): string | null {
  const { userId } = getAuth(request);
  if (Array.isArray(userId)) return userId[0] ?? null;
  return userId ?? null;
}

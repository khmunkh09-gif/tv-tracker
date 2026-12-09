// Энэ файл API response-үүдийг стандарт форматтай үүсгэдэг.
// Frontend амархан зааж болох болгох зорилгоор.

import { Response } from "express";
import type { ApiResponse } from "../types/index.js";

/**
 * Амжилттай response илгээх
 */
export function sendSuccess<T>(
  res: Response,
  data: T,
  message?: string,
  statusCode: number = 200
): Response<ApiResponse<T>> {
  return res.status(statusCode).json({
    success: true,
    data,
    message,
  });
}

/**
 * Алуу response илгээх
 */
export function sendError(
  res: Response,
  error: string,
  message: string,
  statusCode: number = 400
): Response<ApiResponse<never>> {
  return res.status(statusCode).json({
    success: false,
    error,
    message,
  });
}

/**
 * 204 No Content response (bodyгүй)
 */
export function sendNoContent(res: Response): Response {
  return res.status(204).end();
}

/**
 * Server error response
 */
export function sendServerError(
  res: Response,
  message: string = "An unexpected server error occurred."
): Response<ApiResponse<never>> {
  return res.status(500).json({
    success: false,
    error: "INTERNAL_SERVER_ERROR",
    message,
  });
}

/**
 * Not found response
 */
export function sendNotFound(
  res: Response,
  message: string = "Resource not found."
): Response<ApiResponse<never>> {
  return res.status(404).json({
    success: false,
    error: "NOT_FOUND",
    message,
  });
}

/**
 * Unauthorized response
 */
export function sendUnauthorized(
  res: Response,
  message: string = "Authentication required."
): Response<ApiResponse<never>> {
  return res.status(401).json({
    success: false,
    error: "UNAUTHORIZED",
    message,
  });
}

/**
 * Forbidden response
 */
export function sendForbidden(
  res: Response,
  message: string = "Access denied."
): Response<ApiResponse<never>> {
  return res.status(403).json({
    success: false,
    error: "FORBIDDEN",
    message,
  });
}

/**
 * Validation error response
 */
export function sendValidationError(
  res: Response,
  message: string,
  error: string = "VALIDATION_ERROR"
): Response<ApiResponse<never>> {
  return res.status(400).json({
    success: false,
    error,
    message,
  });
}
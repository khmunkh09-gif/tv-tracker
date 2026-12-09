// Энэ файл Custom Media API endpoint-уудын HTTP request/response-ийг удирддаг.

import type { NextFunction, Request, Response } from "express";
import { getClerkUserId } from "../middleware/auth.js";
import {
  createCustomMedia,
  deleteCustomMedia,
  getCustomMedia,
} from "../services/customMediaService.js";
import type { CustomMediaCreateRequest } from "../types/index.js";
import { sendNoContent, sendNotFound, sendSuccess, sendUnauthorized } from "../utils/apiResponse.js";

/**
 * GET /api/v1/custom-media
 * Хэрэглэгчийн бүх custom media авах
 */
export async function getCustomMediaHandler(
  request: Request,
  response: Response,
  next: NextFunction
): Promise<void> {
  try {
    const clerkUserId = getClerkUserId(request);
    if (!clerkUserId) {
      sendUnauthorized(response);
      return;
    }

    const items = await getCustomMedia(clerkUserId);
    sendSuccess(response, items);
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/v1/custom-media
 * Шинэ custom media үүсгэх
 */
export async function createCustomMediaHandler(
  request: Request,
  response: Response,
  next: NextFunction
): Promise<void> {
  try {
    const clerkUserId = getClerkUserId(request);
    if (!clerkUserId) {
      sendUnauthorized(response);
      return;
    }

    const body = request.body as CustomMediaCreateRequest;
    const item = await createCustomMedia(clerkUserId, body);
    sendSuccess(response, item, "Custom media created successfully.", 201);
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/v1/custom-media/:mediaId
 * Custom media устгах (зөвхөн эзэмшигч)
 */
export async function deleteCustomMediaHandler(
  request: Request,
  response: Response,
  next: NextFunction
): Promise<void> {
  try {
    const clerkUserId = getClerkUserId(request);
    if (!clerkUserId) {
      sendUnauthorized(response);
      return;
    }

    const mediaId = String(request.params.mediaId);
    const deleted = await deleteCustomMedia(clerkUserId, mediaId);

    if (!deleted) {
      sendNotFound(response, "Custom media item not found.");
      return;
    }

    sendNoContent(response);
  } catch (error) {
    next(error);
  }
}

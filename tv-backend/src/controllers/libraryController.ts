// Энэ файл Library API endpoint-уудын HTTP request/response-ийг удирддаг.

import type { NextFunction, Request, Response } from "express";
import { getClerkUserId } from "../middleware/auth.js";
import {
  clearWatchlist,
  deleteLibrary,
  getLibrary,
  updateEpisode,
  updateProgress,
  updateWatchlist,
} from "../services/libraryService.js";
import { sendNoContent, sendSuccess, sendUnauthorized } from "../utils/apiResponse.js";

/**
 * GET /api/v1/library
 * Хэрэглэгчийн library авах
 */
export async function getLibraryHandler(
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

    const library = await getLibrary(clerkUserId);
    sendSuccess(response, library);
  } catch (error) {
    next(error);
  }
}

/**
 * PATCH /api/v1/library/watchlist
 * Watchlist нэмэх/хасах: Body { mediaId: string, saved: boolean }
 */
export async function updateWatchlistHandler(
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

    const { mediaId, saved } = request.body as { mediaId: string; saved: boolean };
    const library = await updateWatchlist(clerkUserId, mediaId, saved);
    sendSuccess(response, library);
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/v1/library/watchlist
 * Бүх watchlist устгах
 */
export async function clearWatchlistHandler(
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

    const library = await clearWatchlist(clerkUserId);
    sendSuccess(response, library);
  } catch (error) {
    next(error);
  }
}

/**
 * PATCH /api/v1/library/progress/:mediaId
 * Progress хадгалах (0-100): Body { progress: number }
 */
export async function updateProgressHandler(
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
    const { progress } = request.body as { progress: number };
    const library = await updateProgress(clerkUserId, mediaId, progress);
    sendSuccess(response, library);
  } catch (error) {
    next(error);
  }
}

/**
 * PATCH /api/v1/library/episodes/:mediaId
 * Episode progress хадгалах: Body { season: number, episode: number }
 */
export async function updateEpisodeHandler(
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
    const { season, episode } = request.body as { season: number; episode: number };
    const library = await updateEpisode(clerkUserId, mediaId, season, episode);
    sendSuccess(response, library);
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/v1/library
 * Library бүгдийг устгах
 */
export async function deleteLibraryHandler(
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

    await deleteLibrary(clerkUserId);
    sendNoContent(response);
  } catch (error) {
    next(error);
  }
}

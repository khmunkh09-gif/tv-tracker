// Энэ файл Library API route-уудыг зааж байна (/api/v1/library).

import { Router } from "express";
import {
  clearWatchlistHandler,
  deleteLibraryHandler,
  getLibraryHandler,
  updateEpisodeHandler,
  updateProgressHandler,
  updateWatchlistHandler,
} from "../controllers/libraryController.js";
import { authRequired } from "../middleware/auth.js";
import { validateRequest } from "../middleware/validation.js";
import {
  episodeUpdateSchema,
  progressUpdateSchema,
  watchlistUpdateSchema,
} from "../utils/validation.js";

const router = Router();

// Бүх library route Clerk auth шаардлагатай (401 JSON буцаана)
router.use(authRequired);

router.get("/", getLibraryHandler);
router.delete("/", deleteLibraryHandler);

router.patch("/watchlist", validateRequest(watchlistUpdateSchema), updateWatchlistHandler);
router.delete("/watchlist", clearWatchlistHandler);

router.patch("/progress/:mediaId", validateRequest(progressUpdateSchema), updateProgressHandler);
router.patch("/episodes/:mediaId", validateRequest(episodeUpdateSchema), updateEpisodeHandler);

export default router;

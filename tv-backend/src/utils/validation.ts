// Энэ файл request validation-д ашиглагдах Zod schema-уудыг агуулна.

import { z } from "zod";

/** Хоосон string эсвэл null-г undefined болгож optional тоон талбарт хөрвүүлэх */
function optionalNumber<T extends z.ZodTypeAny>(schema: T) {
  return z.preprocess((value) => {
    if (value === "" || value === null || value === undefined) return undefined;
    return typeof value === "string" ? Number(value) : value;
  }, schema.optional());
}

/**
 * Media ID validation - alphanumeric, underscore, hyphen, 1-80 тэмдэгт
 */
export const mediaIdSchema = z
  .string()
  .trim()
  .regex(/^[A-Za-z0-9_-]{1,80}$/, "Invalid media ID format");

/**
 * Watchlist update validation
 */
export const watchlistUpdateSchema = z.object({
  body: z.object({
    mediaId: mediaIdSchema,
    saved: z.boolean(),
  }),
});

/**
 * Progress update validation (0 - 100)
 */
export const progressUpdateSchema = z.object({
  params: z.object({
    mediaId: mediaIdSchema,
  }),
  body: z.object({
    progress: z.number().finite().min(0).max(100),
  }),
});

/**
 * Episode update validation
 */
export const episodeUpdateSchema = z.object({
  params: z.object({
    mediaId: mediaIdSchema,
  }),
  body: z.object({
    season: z.number().int().min(1).max(1000),
    episode: z.number().int().min(1).max(1000),
  }),
});

/**
 * Custom media create validation
 */
export const customMediaCreateSchema = z.object({
  body: z.object({
    title: z.string().trim().min(1, "Title is required").max(200),
    type: z.enum(["Movie", "TV Show"]),
    poster: z.string().trim().max(2000).optional().default(""),
    backdrop: z.string().trim().max(2000).optional().default(""),
    genres: z.array(z.string().trim().max(50)).max(20).optional().default([]),
    year: optionalNumber(z.number().int().min(1888).max(2100)),
    rating: optionalNumber(z.number().finite().min(0).max(10)).transform((v) => v ?? 0),
    duration: z.string().trim().max(100).optional().default(""),
    synopsis: z.string().trim().max(5000).optional().default(""),
    tagline: z.string().trim().max(500).optional().default(""),
    cast: z.array(z.string().trim().max(100)).max(30).optional().default([]),
    totalSeasons: optionalNumber(z.number().int().min(1).max(100)).transform((v) => v ?? 1),
    episodesPerSeason: optionalNumber(z.number().int().min(1).max(1000)).transform((v) => v ?? 8),
  }),
});

/**
 * Custom media delete validation
 */
export const customMediaDeleteSchema = z.object({
  params: z.object({
    mediaId: mediaIdSchema,
  }),
});

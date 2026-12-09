// Энэ файл Custom Media бизнес логик болон PostgreSQL (Prisma) үйлдлүүдийг агуулна.

import { prisma } from "../config/database.js";
import type { MediaType } from "../generated/prisma/client.js";
import type { CustomMediaCreateRequest } from "../types/index.js";
import { sanitizeArray, sanitizeInput, serializeCustomMedia } from "../utils/helpers.js";

/**
 * Frontend ("Movie" | "TV Show") -> Prisma enum ("Movie" | "TV_Show")
 */
function toPrismaMediaType(type: "Movie" | "TV Show"): MediaType {
  return type === "TV Show" ? "TV_Show" : "Movie";
}

/**
 * Хэрэглэгчийн бүх custom media авах
 */
export async function getCustomMedia(clerkUserId: string) {
  const items = await prisma.customMedia.findMany({
    where: { clerkUserId },
    orderBy: { createdAt: "desc" },
  });
  return items.map(serializeCustomMedia);
}

/**
 * Шинэ custom media үүсгэх
 */
export async function createCustomMedia(
  clerkUserId: string,
  input: CustomMediaCreateRequest
) {
  const item = await prisma.customMedia.create({
    data: {
      clerkUserId,
      title: sanitizeInput(input.title, 200),
      type: toPrismaMediaType(input.type),
      poster: sanitizeInput(input.poster ?? "", 2000),
      backdrop: sanitizeInput(input.backdrop ?? "", 2000),
      genres: sanitizeArray(input.genres ?? [], 20, 50),
      year: input.year,
      rating: input.rating ?? 0,
      duration: sanitizeInput(input.duration ?? "", 100),
      synopsis: sanitizeInput(input.synopsis ?? "", 5000),
      tagline: sanitizeInput(input.tagline ?? "", 500),
      cast: sanitizeArray(input.cast ?? [], 30, 100),
      totalSeasons: input.totalSeasons ?? 1,
      episodesPerSeason: input.episodesPerSeason ?? 8,
    },
  });
  return serializeCustomMedia(item);
}

/**
 * Custom media устгах (зөвхөн эзэмшигч устгана)
 */
export async function deleteCustomMedia(
  clerkUserId: string,
  mediaId: string
): Promise<boolean> {
  const result = await prisma.customMedia.deleteMany({
    where: {
      id: mediaId,
      clerkUserId,
    },
  });
  return result.count > 0;
}

// Энэ файл ерөнхий ашиглагдах helper болон serializer function-уудыг агуулна.

import type { CustomMedia, UserLibrary } from "../generated/prisma/client.js";
import type { CustomMediaResponse, LibraryResponse } from "../types/index.js";

/**
 * Media ID формат зөв эсэхийг шалгах (alphanumeric, _, -, 1-80 тэмдэгт)
 */
export function isValidMediaId(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9_-]{1,80}$/.test(value);
}

/**
 * String утгыг trim хийж, уртыг хязгаарлах
 */
export function sanitizeInput(value: unknown, maxLength: number = 5000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

/**
 * String array утгыг цэвэрлэх
 */
export function sanitizeArray(
  value: unknown,
  maxItems: number = 50,
  maxItemLength: number = 200
): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    .map((item) => item.trim().slice(0, maxItemLength))
    .slice(0, maxItems);
}

/**
 * Prisma JSON талбарыг plain object болгох
 */
export function jsonToPlainObject<T = Record<string, unknown>>(value: unknown): T {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as T;
  }
  return {} as T;
}

/**
 * UserLibrary бичлэгийг API response формат руу хөрвүүлэх
 */
export function serializeLibrary(library: UserLibrary | null): LibraryResponse {
  if (!library) {
    return {
      exists: false,
      watchlistIds: [],
      progressMap: {},
      episodeMap: {},
    };
  }

  return {
    exists: true,
    watchlistIds: library.watchlistIds ?? [],
    progressMap: jsonToPlainObject<Record<string, number>>(library.progress),
    episodeMap: jsonToPlainObject<Record<string, { season: number; episode: number }>>(library.episodes),
    updatedAt: library.updatedAt ?? null,
  };
}

/**
 * Prisma MediaType enum ("Movie" | "TV_Show") -> Frontend ("Movie" | "TV Show")
 */
function fromPrismaMediaType(type: string): "Movie" | "TV Show" {
  return type === "TV_Show" ? "TV Show" : "Movie";
}

/**
 * CustomMedia бичлэгийг API response формат руу хөрвүүлэх
 */
export function serializeCustomMedia(media: CustomMedia): CustomMediaResponse {
  return {
    id: media.id,
    clerkUserId: media.clerkUserId,
    title: media.title,
    type: fromPrismaMediaType(media.type),
    poster: media.poster,
    backdrop: media.backdrop,
    genres: media.genres,
    year: media.year,
    rating: media.rating,
    duration: media.duration,
    synopsis: media.synopsis,
    tagline: media.tagline,
    cast: media.cast,
    totalSeasons: media.totalSeasons,
    episodesPerSeason: media.episodesPerSeason,
    isCustom: media.isCustom,
    createdAt: media.createdAt,
    updatedAt: media.updatedAt,
  };
}

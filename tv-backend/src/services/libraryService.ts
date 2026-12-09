// Энэ файл Library бизнес логик болон PostgreSQL (Prisma) үйлдлүүдийг агуулна.

import { prisma } from "../config/database.js";
import { isValidMediaId, jsonToPlainObject, serializeLibrary } from "../utils/helpers.js";

/**
 * Хэрэглэгчийн library авах (олдохгүй бол хоосон бүтэц буцаана, DB бичлэг үүсгэхгүй)
 */
export async function getLibrary(clerkUserId: string) {
  const library = await prisma.userLibrary.findUnique({
    where: { clerkUserId },
  });
  return serializeLibrary(library);
}

/**
 * Watchlist update хийх (saved=true -> давхардуулахгүй нэмэх, saved=false -> устгах)
 */
export async function updateWatchlist(
  clerkUserId: string,
  mediaId: string,
  saved: boolean
) {
  if (!isValidMediaId(mediaId)) {
    throw new Error("Invalid mediaId format");
  }

  const existing = await prisma.userLibrary.findUnique({
    where: { clerkUserId },
  });

  if (saved) {
    const currentIds = existing?.watchlistIds ?? [];
    const nextIds = currentIds.includes(mediaId) ? currentIds : [...currentIds, mediaId];

    const library = await prisma.userLibrary.upsert({
      where: { clerkUserId },
      create: {
        clerkUserId,
        watchlistIds: [mediaId],
      },
      update: {
        watchlistIds: { set: nextIds },
      },
    });
    return serializeLibrary(library);
  }

  // Бичлэг хараахан үүсээгүй бол 500 алдаа гаргахын оронд хоосон library буцаана
  if (!existing) {
    return serializeLibrary(null);
  }

  const library = await prisma.userLibrary.update({
    where: { clerkUserId },
    data: {
      watchlistIds: {
        set: existing.watchlistIds.filter((id: string) => id !== mediaId),
      },
    },
  });
  return serializeLibrary(library);
}

/**
 * Бүх watchlist цэвэрлэх
 */
export async function clearWatchlist(clerkUserId: string) {
  const existing = await prisma.userLibrary.findUnique({
    where: { clerkUserId },
  });

  if (!existing) {
    return serializeLibrary(null);
  }

  const library = await prisma.userLibrary.update({
    where: { clerkUserId },
    data: { watchlistIds: [] },
  });
  return serializeLibrary(library);
}

/**
 * Үзэлтийн явц (progress: 0-100) хадгалах
 */
export async function updateProgress(
  clerkUserId: string,
  mediaId: string,
  progress: number
) {
  if (!isValidMediaId(mediaId) || !Number.isFinite(progress) || progress < 0 || progress > 100) {
    throw new Error("Invalid mediaId or progress value");
  }

  const existing = await prisma.userLibrary.findUnique({ where: { clerkUserId } });
  const currentProgress = jsonToPlainObject<Record<string, number>>(existing?.progress);

  const library = await prisma.userLibrary.upsert({
    where: { clerkUserId },
    create: {
      clerkUserId,
      progress: { [mediaId]: progress },
    },
    update: {
      progress: {
        set: { ...currentProgress, [mediaId]: progress },
      },
    },
  });

  return serializeLibrary(library);
}

/**
 * Цувралын ангийн явц (season, episode) хадгалах
 */
export async function updateEpisode(
  clerkUserId: string,
  mediaId: string,
  season: number,
  episode: number
) {
  if (!isValidMediaId(mediaId) || season < 1 || episode < 1) {
    throw new Error("Invalid mediaId, season, or episode");
  }

  const existing = await prisma.userLibrary.findUnique({ where: { clerkUserId } });
  const currentEpisodes = jsonToPlainObject<Record<string, { season: number; episode: number }>>(
    existing?.episodes
  );

  const library = await prisma.userLibrary.upsert({
    where: { clerkUserId },
    create: {
      clerkUserId,
      episodes: { [mediaId]: { season, episode } },
    },
    update: {
      episodes: {
        set: { ...currentEpisodes, [mediaId]: { season, episode } },
      },
    },
  });

  return serializeLibrary(library);
}

/**
 * Хэрэглэгчийн library-г бүгдийг устгах (бичлэг байхгүй байсан ч алдаа өгөхгүй)
 */
export async function deleteLibrary(clerkUserId: string): Promise<void> {
  await prisma.userLibrary.deleteMany({
    where: { clerkUserId },
  });
}

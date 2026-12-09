// Энэ файл бүх TypeScript type-уудыг агуулна.

import type { UserLibrary, CustomMedia, MediaType } from "../generated/prisma/client.js";

export interface LibraryResponse {
  exists: boolean;
  watchlistIds: string[];
  progressMap: Record<string, number>;
  episodeMap: Record<string, { season: number; episode: number }>;
  updatedAt?: Date | null;
}

export interface CustomMediaResponse {
  id: string;
  clerkUserId: string;
  title: string;
  type: "Movie" | "TV Show";
  poster: string;
  backdrop: string;
  genres: string[];
  year: number | null;
  rating: number;
  duration: string;
  synopsis: string;
  tagline: string;
  cast: string[];
  totalSeasons: number;
  episodesPerSeason: number;
  isCustom: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface WatchlistUpdateRequest {
  mediaId: string;
  saved: boolean;
}

export interface ProgressUpdateRequest {
  progress: number;
}

export interface EpisodeUpdateRequest {
  season: number;
  episode: number;
}

export interface CustomMediaCreateRequest {
  title: string;
  type: "Movie" | "TV Show";
  poster?: string;
  backdrop?: string;
  genres?: string[];
  year?: number;
  rating?: number;
  duration?: string;
  synopsis?: string;
  tagline?: string;
  cast?: string[];
  totalSeasons?: number;
  episodesPerSeason?: number;
}

export interface ApiErrorResponse {
  success: false;
  error: string;
  message: string;
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message?: string;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export type { UserLibrary, CustomMedia, MediaType };

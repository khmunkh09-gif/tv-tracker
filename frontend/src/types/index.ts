// Энэ файл бүх TypeScript төрөлүүдийг (types, interfaces) агуулна.
// Фронтенд бүхий л компонент, хуук, сервисууд эндээс төрөл авна.

export type Language = "mn" | "en";
export type Theme = "dark" | "light";

export interface MediaItem {
  id: string;
  title: string;
  type: "Movie" | "TV Show";
  category?: string;
  year: number;
  rating: number;
  duration: string;
  genres: string[];
  featured?: boolean;
  accentGradient?: string;
  badge?: string;
  tagline?: string;
  synopsis?: string;
  cast?: string[];
  poster?: string;
  posterAlt?: string;
  backdrop?: string;
  trailerEmbedUrl?: string;
  trailerWatchUrl?: string;
  trailerNote?: string;
  defaultProgress?: number;
  defaultEpisode?: EpisodeInfo | null;
}

export interface EpisodeInfo {
  season: number;
  episode: number;
  totalSeasons: number;
  episodesPerSeason: number;
}

export interface CustomMediaItem {
  id: string;
  title: string;
  type: "Movie" | "TV Show";
  poster: string;
  backdrop: string;
  genres: string[];
  year: number;
  rating: number;
  duration: string;
  synopsis: string;
  tagline: string;
  cast: string[];
  totalSeasons: number;
  episodesPerSeason: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface LibraryData {
  watchlistIds: string[];
  progressMap: Record<string, number>;
  episodeMap: Record<string, EpisodeInfo>;
}

export interface LibraryMutation {
  kind: "watchlist" | "clearWatchlist" | "progress" | "episode";
  mediaId?: string;
  saved?: boolean;
  progress?: number;
  season?: number;
  episode?: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface FilterState {
  searchQuery: string;
  activeType: string;
  activeGenre: string;
  sortBy: string;
}

export interface ModalState {
  item: MediaItem | null;
  showTrailer: boolean;
}

export type TypeFilter = "All" | "Movie" | "TV Show";
export type GenreFilter = "All" | "Sci-Fi" | "Thriller" | "Action" | "Drama" | "Mystery" | "Crime" | "Adventure" | "Comedy" | "Animation";
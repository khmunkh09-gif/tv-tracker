// Энэ файл Library state удирдах custom hook агуулна.
// LocalStorage, Remote API, Mutation queue зэргийг энд бүрэн удирдана.

"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useUser, useAuth } from "@clerk/nextjs";
import type { LibraryData, LibraryMutation, MediaItem, EpisodeInfo } from "@/types";
import {
  getLibrary,
  updateWatchlist,
  clearWatchlist,
  updateProgress,
  updateEpisode,
  deleteLibrary,
} from "@/services/libraryApi";
import { STORAGE_KEYS } from "@/config";

/**
 * Анхны progress map үүсгэх
 */
function getInitialProgress(items: MediaItem[]): Record<string, number> {
  return Object.fromEntries(items.map((item) => [item.id, item.defaultProgress || 0]));
}

/**
 * Анхны episode map үүсгэх
 */
function getInitialEpisodes(items: MediaItem[]): Record<string, EpisodeInfo> {
  return Object.fromEntries(
    items
      .filter((item) => item.type === "TV Show" && item.defaultEpisode)
      .map((item) => [
        item.id,
        {
          season: item.defaultEpisode!.season,
          episode: item.defaultEpisode!.episode,
          totalSeasons: item.defaultEpisode!.totalSeasons,
          episodesPerSeason: item.defaultEpisode!.episodesPerSeason,
        },
      ])
  );
}

/**
 * LocalStorage-оос унших
 */
function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * LocalStorage-руу бичих
 */
function writeStorage(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Хөтөч санах ой руу бичих боломжгүй үед алдааг алгасна
  }
}

/**
 * Storage түлхүүрүүдийг үүсгэх (user-specific)
 */
function getStorageKeys(userId: string | null): {
  watchlist: string;
  progress: string;
  episodes: string;
} {
  const suffix = userId ? `user_${userId}` : "guest_v1";
  return {
    watchlist: `${STORAGE_KEYS.WATCHLIST_PREFIX}${suffix}`,
    progress: `${STORAGE_KEYS.PROGRESS_PREFIX}${suffix}`,
    episodes: `${STORAGE_KEYS.EPISODES_PREFIX}${suffix}`,
  };
}

/**
 * Cache library-г унших
 */
function getCachedLibrary(
  storageKeys: ReturnType<typeof getStorageKeys>,
  isSignedIn: boolean,
  items: MediaItem[]
): LibraryData {
  const savedWatchlist = readStorage(storageKeys.watchlist, null);
  const savedProgress = readStorage(storageKeys.progress, null);
  const savedEpisodes = readStorage(storageKeys.episodes, null);

  return {
    watchlistIds: Array.isArray(savedWatchlist)
      ? savedWatchlist
      : isSignedIn
      ? []
      : ["cnm-01", "cnm-02"],
    progressMap:
      savedProgress && typeof savedProgress === "object"
        ? { ...getInitialProgress(items), ...savedProgress }
        : getInitialProgress(items),
    episodeMap:
      savedEpisodes && typeof savedEpisodes === "object"
        ? { ...getInitialEpisodes(items), ...savedEpisodes }
        : getInitialEpisodes(items),
  };
}

/**
 * Library mutation-т apply хийх (optimistic update)
 */
function applyLibraryMutation(
  library: LibraryData,
  mutation: LibraryMutation
): LibraryData {
  const currentWatchlist = Array.isArray(library.watchlistIds) ? library.watchlistIds : [];
  if (mutation.kind === "watchlist") {
    return {
      ...library,
      watchlistIds: mutation.saved
        ? Array.from(new Set([...currentWatchlist, mutation.mediaId!]))
        : currentWatchlist.filter((id) => id !== mutation.mediaId),
    };
  }
  if (mutation.kind === "clearWatchlist") {
    return { ...library, watchlistIds: [] };
  }
  if (mutation.kind === "progress") {
    return {
      ...library,
      progressMap: {
        ...library.progressMap,
        [mutation.mediaId!]: mutation.progress!,
      },
    };
  }
  if (mutation.kind === "episode") {
    const existingEpisode = library.episodeMap[mutation.mediaId!];
    return {
      ...library,
      episodeMap: {
        ...library.episodeMap,
        [mutation.mediaId!]: {
          season: mutation.season!,
          episode: mutation.episode!,
          totalSeasons: existingEpisode?.totalSeasons || 1,
          episodesPerSeason: existingEpisode?.episodesPerSeason || 8,
        },
      },
    };
  }
  return library;
}

interface UseLibraryOptions {
  mediaItems: MediaItem[];
}

interface UseLibraryReturn {
  // State
  watchlistIds: string[];
  progressMap: Record<string, number>;
  episodeMap: Record<string, EpisodeInfo>;
  isHydrated: boolean;
  libraryStatus: "idle" | "loading" | "ready" | "error" | "local";
  hasLibraryError: boolean;

  // Actions
  toggleWatchlist: (mediaId: string) => void;
  updateProgress: (mediaId: string, progress: number) => void;
  updateEpisode: (mediaId: string, season: number, episode: number) => void;
  clearWatchlist: () => void;
  retryLibrary: () => void;
  changeEpisode: (mediaId: string, season: number, episode: number, meta: EpisodeInfo) => void;
  markNextEpisode: (mediaId: string, meta: EpisodeInfo) => void;
}

/**
 * useLibrary - Library state удирдах хуук
 *
 * Энэ хуук:
 * - LocalStorage-оос хадгалсан өгөгдөл уншина
 * - Нэвтэрсэн хэрэглэгчийн хувьд API-аас library татаж ирнэ
 * - Mutation queue ашиглан optimistic update хийнэ
 * - Ануудагчдад (guest) зөвхөн LocalStorage ашиглана
 */
export function useLibrary({ mediaItems }: UseLibraryOptions): UseLibraryReturn {
  const { user, isLoaded } = useUser();
  const { getToken } = useAuth();
  const getTokenRef = useRef(getToken);
  getTokenRef.current = getToken;

  // State
  const [watchlistIds, setWatchlistIds] = useState<string[]>(["cnm-01", "cnm-02"]);
  const [progressMap, setProgressMap] = useState<Record<string, number>>(() =>
    getInitialProgress(mediaItems)
  );
  const [episodeMap, setEpisodeMap] = useState<Record<string, EpisodeInfo>>(() =>
    getInitialEpisodes(mediaItems)
  );
  const [isHydrated, setIsHydrated] = useState(false);
  const [libraryStatus, setLibraryStatus] = useState<UseLibraryReturn["libraryStatus"]>("idle");
  const [hasLibraryError, setHasLibraryError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);

  // Refs for async operations
  const remoteReadyRef = useRef(false);
  const pendingMutationsRef = useRef<LibraryMutation[]>([]);
  const writeQueueRef = useRef(Promise.resolve());
  const activeUserIdRef = useRef(user?.id);
  const libraryOwnerRef = useRef(user?.id ?? null);
  activeUserIdRef.current = user?.id;

  // Storage keys (user-specific)
  const storageKeys = useMemo(
    () => getStorageKeys(user?.id ?? null),
    [user?.id]
  );

  // --- Library load effect ---
  useEffect(() => {
    if (!isLoaded) return;

    const currentOwnerId = user?.id ?? null;
    if (libraryOwnerRef.current !== currentOwnerId) {
      pendingMutationsRef.current = [];
      remoteReadyRef.current = false;
      libraryOwnerRef.current = currentOwnerId;
    }

    // Reset hydration state for new user
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsHydrated((prev) => (prev ? false : prev));

    let cancelled = false;
    const cachedLibrary = getCachedLibrary(storageKeys, Boolean(user?.id), mediaItems);

    function applyCachedLibrary(library = cachedLibrary) {
      setWatchlistIds(library.watchlistIds);
      setProgressMap(library.progressMap);
      setEpisodeMap(library.episodeMap);
      setIsHydrated(true);
    }

    if (!user?.id) {
      // Guest user - only local storage
      remoteReadyRef.current = false;
      pendingMutationsRef.current = [];
      setLibraryStatus("local");
      setHasLibraryError(false);
      applyCachedLibrary();
      return () => {
        cancelled = true;
      };
    }

    // Signed-in user - load from API
    remoteReadyRef.current = false;
    setLibraryStatus("loading");

    async function loadLibrary() {
      try {
        const remoteLibrary = await getLibrary(() => getTokenRef.current());
        if (cancelled) return;

        const remoteData = remoteLibrary
          ? {
              watchlistIds: Array.isArray(remoteLibrary.watchlistIds) ? remoteLibrary.watchlistIds : [],
              progressMap: {
                ...getInitialProgress(mediaItems),
                ...(remoteLibrary.progressMap && typeof remoteLibrary.progressMap === "object" ? remoteLibrary.progressMap : {}),
              },
              episodeMap: {
                ...getInitialEpisodes(mediaItems),
                ...(remoteLibrary.episodeMap && typeof remoteLibrary.episodeMap === "object" ? remoteLibrary.episodeMap : {}),
              },
            }
          : cachedLibrary;

        const pending = pendingMutationsRef.current;
        const mergedLibrary = pending.reduce(applyLibraryMutation, remoteData);

        setWatchlistIds(mergedLibrary.watchlistIds);
        setProgressMap(mergedLibrary.progressMap);
        setEpisodeMap(mergedLibrary.episodeMap);
        setIsHydrated(true);
        setLibraryStatus("ready");
        setHasLibraryError(false);
        remoteReadyRef.current = true;
        pendingMutationsRef.current = [];
        pending.forEach(sendRemoteMutation);
      } catch (error) {
        if (cancelled) return;
        console.error("Unable to load the signed-in user's library.", error);
        remoteReadyRef.current = false;
        setLibraryStatus("error");
        setHasLibraryError(true);
        applyCachedLibrary(
          pendingMutationsRef.current.reduce(applyLibraryMutation, cachedLibrary)
        );
      }
    }

    void loadLibrary();
    return () => {
      cancelled = true;
    };
  }, [isLoaded, loadAttempt, storageKeys, user?.id, mediaItems]);

  // --- Auto-save to LocalStorage ---
  useEffect(() => {
    if (isHydrated) writeStorage(storageKeys.watchlist, watchlistIds);
  }, [watchlistIds, isHydrated, storageKeys.watchlist]);

  useEffect(() => {
    if (isHydrated) writeStorage(storageKeys.progress, progressMap);
  }, [progressMap, isHydrated, storageKeys.progress]);

  useEffect(() => {
    if (isHydrated) writeStorage(storageKeys.episodes, episodeMap);
  }, [episodeMap, isHydrated, storageKeys.episodes]);

  // --- Remote mutation sender ---
  const sendRemoteMutation = useCallback(
    async (mutation: LibraryMutation) => {
      const ownerId = user?.id;
      if (!ownerId) return;

      try {
        if (activeUserIdRef.current !== ownerId) return;
        if (!remoteReadyRef.current) {
          pendingMutationsRef.current.push(mutation);
          return;
        }

        switch (mutation.kind) {
          case "watchlist":
            await updateWatchlist(
              () => getTokenRef.current(),
              mutation.mediaId,
              mutation.saved!
            );
            break;
          case "clearWatchlist":
            await clearWatchlist(() => getTokenRef.current());
            break;
          case "progress":
            await updateProgress(
              () => getTokenRef.current(),
              mutation.mediaId,
              mutation.progress!
            );
            break;
          case "episode":
            await updateEpisode(
              () => getTokenRef.current(),
              mutation.mediaId,
              mutation.season!,
              mutation.episode!
            );
            break;
        }
        setHasLibraryError(false);
      } catch (error) {
        console.error("Unable to save a library change.", error);
        remoteReadyRef.current = false;
        pendingMutationsRef.current.push(mutation);
        setHasLibraryError(true);
      }
    },
    [user?.id]
  );

  // --- Queue mutation (optimistic update + remote) ---
  const queueLibraryMutation = useCallback(
    (mutation: LibraryMutation) => {
      if (!user?.id) return;
      if (remoteReadyRef.current) {
        sendRemoteMutation(mutation);
      } else {
        pendingMutationsRef.current.push(mutation);
      }
    },
    [user?.id, sendRemoteMutation]
  );

  // --- Public actions ---
  const toggleWatchlist = useCallback(
    (mediaId: string) => {
      const currentWatchlist = Array.isArray(watchlistIds) ? watchlistIds : [];
      const saved = !currentWatchlist.includes(mediaId);
      setWatchlistIds((prev) => {
        const current = Array.isArray(prev) ? prev : [];
        return current.includes(mediaId)
          ? current.filter((itemId) => itemId !== mediaId)
          : [...current, mediaId];
      });
      queueLibraryMutation({ kind: "watchlist", mediaId, saved });
    },
    [watchlistIds, queueLibraryMutation]
  );

  const updateProgressFn = useCallback(
    (mediaId: string, nextProgress: number) => {
      const clamped = Math.min(100, Math.max(0, Number(nextProgress) || 0));
      setProgressMap((prev) => ({ ...prev, [mediaId]: clamped }));
      queueLibraryMutation({ kind: "progress", mediaId, progress: clamped });
    },
    [queueLibraryMutation]
  );

  const updateEpisodeFn = useCallback(
    (mediaId: string, season: number, episode: number) => {
      setEpisodeMap((prev) => {
        const existing = prev[mediaId];
        return {
          ...prev,
          [mediaId]: {
            season,
            episode,
            totalSeasons: existing?.totalSeasons || 1,
            episodesPerSeason: existing?.episodesPerSeason || 8,
          },
        };
      });
      queueLibraryMutation({ kind: "episode", mediaId, season, episode });
    },
    [queueLibraryMutation]
  );

  const clearWatchlistFn = useCallback(() => {
    setWatchlistIds([]);
    queueLibraryMutation({ kind: "clearWatchlist" });
  }, [queueLibraryMutation]);

  const retryLibrary = useCallback(() => {
    setLoadAttempt((attempt) => attempt + 1);
  }, []);

  // Episode change with progress calculation
  const changeEpisode = useCallback(
    (mediaId: string, season: number, episode: number, meta: EpisodeInfo) => {
      updateEpisodeFn(mediaId, season, episode);

      const total = meta.totalSeasons * meta.episodesPerSeason;
      const done = Math.min(total, (season - 1) * meta.episodesPerSeason + episode);
      const percent = Math.min(100, Math.max(10, Math.round((done / total) * 100)));
      updateProgressFn(mediaId, percent);
    },
    [updateEpisodeFn, updateProgressFn]
  );

  // Mark next episode
  const markNextEpisode = useCallback(
    (mediaId: string, meta: EpisodeInfo) => {
      const current = episodeMap[mediaId] || {
        season: meta.season || 1,
        episode: meta.episode || 1,
      };

      let nextSeason = current.season;
      let nextEpisode = current.episode + 1;

      if (nextEpisode > meta.episodesPerSeason) {
        if (nextSeason < meta.totalSeasons) {
          nextSeason += 1;
          nextEpisode = 1;
        } else {
          nextEpisode = meta.episodesPerSeason;
        }
      }

      changeEpisode(mediaId, nextSeason, nextEpisode, meta);
    },
    [episodeMap, changeEpisode]
  );

  return {
    watchlistIds,
    progressMap,
    episodeMap,
    isHydrated,
    libraryStatus,
    hasLibraryError,
    toggleWatchlist,
    updateProgress: updateProgressFn,
    updateEpisode: updateEpisodeFn,
    clearWatchlist: clearWatchlistFn,
    retryLibrary,
    changeEpisode,
    markNextEpisode,
  };
}
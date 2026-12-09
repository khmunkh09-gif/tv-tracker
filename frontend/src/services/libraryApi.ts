// Энэ файл API дуудлагыг удирдах үйлчилгээ (service) агуулна.
// Backend API-тай холбоотой бүх request энд бичигдэнэ.

import type { ApiResponse, CustomMediaItem, LibraryData } from "@/types";
import { API_BASE_URL, API_VERSION } from "@/config";

/**
 * Clerk token-аас авсан authorization header үүсгэнэ.
 * Хэрэв хэрэглэгч нэвтрээгүй (token байхгүй) бол null буцаана.
 */
async function getAuthHeaders(
  getToken: () => Promise<string | null>,
): Promise<HeadersInit | null> {
  const token = await getToken();
  if (!token) {
    return null;
  }
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

/**
 * API request хийх үндсэн функц
 */
async function apiRequest<T>(
  path: string,
  getToken: () => Promise<string | null>,
  options: RequestInit = {},
): Promise<T> {
  const headers = await getAuthHeaders(getToken);

  // Хэрэглэгч нэвтрээгүй үед хүсэлт явуулахгүйгээр хоосон утга буцаана
  if (!headers) {
    console.debug(`[API] No auth token, skipping request to ${path}`);
    return null as T;
  }

  const url = `${API_BASE_URL}${API_VERSION}${path}`;
  const authHeader = headers && typeof headers === "object" && "Authorization" in headers
    ? (headers as Record<string, string>).Authorization
    : undefined;
  console.debug(`[API] Request: ${options.method || "GET"} ${url}`, {
    hasAuth: !!authHeader,
    authPrefix: authHeader?.substring(0, 20),
  });

  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      cache: "no-store",
      headers: {
        ...headers,
        ...options.headers,
      },
    });
  } catch (networkError) {
    const authHeader = headers && typeof headers === "object" && "Authorization" in headers
      ? (headers as Record<string, string>).Authorization
      : undefined;
    console.error(
      `[Network Error] Backend-тэй холбогдож чадсангүй (${API_BASE_URL}):`,
      networkError,
      `\nURL: ${url}`,
      `\nMethod: ${options.method || "GET"}`,
      `\nHeaders:`, { Authorization: authHeader ? "***" : undefined },
    );
    throw new Error(
      "Сервертэй холбогдож чадсангүй. Backend ажиллаж байгаа эсэхийг шалгана уу.",
    );
  }

  if (response.status === 204) {
    return null as T;
  }

  const text = await response.text();
  const payload = text ? JSON.parse(text) : null;

  if (!response.ok) {
    console.error(`[API Error] ${path} - Status: ${response.status}`, payload);
    throw new Error(payload?.message || `Request failed (${response.status}).`);
  }

  return payload as T;
}

// ============================================================================
// LIBRARY API
// ============================================================================

/**
 * Хэрэглэгчийн library авах
 */
export async function getLibrary(
  getToken: () => Promise<string | null>,
): Promise<LibraryData> {
  return apiRequest<LibraryData>("/library", getToken);
}

/**
 * Watchlist update хийх (add/remove)
 */
export async function updateWatchlist(
  getToken: () => Promise<string | null>,
  mediaId: string,
  saved: boolean,
): Promise<LibraryData> {
  return apiRequest<LibraryData>("/library/watchlist", getToken, {
    method: "PATCH",
    body: JSON.stringify({ mediaId, saved }),
  });
}

/**
 * Бүх watchlist устгах
 */
export async function clearWatchlist(
  getToken: () => Promise<string | null>,
): Promise<LibraryData> {
  return apiRequest<LibraryData>("/library/watchlist", getToken, {
    method: "DELETE",
  });
}

/**
 * Progress update хийх (0-100)
 */
export async function updateProgress(
  getToken: () => Promise<string | null>,
  mediaId: string,
  progress: number,
): Promise<LibraryData> {
  return apiRequest<LibraryData>(
    `/library/progress/${encodeURIComponent(mediaId)}`,
    getToken,
    {
      method: "PATCH",
      body: JSON.stringify({ progress }),
    },
  );
}

/**
 * Episode progress update хийх
 */
export async function updateEpisode(
  getToken: () => Promise<string | null>,
  mediaId: string,
  season: number,
  episode: number,
): Promise<LibraryData> {
  return apiRequest<LibraryData>(
    `/library/episodes/${encodeURIComponent(mediaId)}`,
    getToken,
    {
      method: "PATCH",
      body: JSON.stringify({ season, episode }),
    },
  );
}

/**
 * Library-г бүгдийг устгах
 */
export async function deleteLibrary(
  getToken: () => Promise<string | null>,
): Promise<void> {
  await apiRequest<void>("/library", getToken, {
    method: "DELETE",
  });
}

// ============================================================================
// CUSTOM MEDIA API
// ============================================================================

/**
 * Хэрэглэгчийн custom media жагсаалт авах
 */
export async function getCustomMedia(
  getToken: () => Promise<string | null>,
): Promise<CustomMediaItem[]> {
  return apiRequest<CustomMediaItem[]>("/custom-media", getToken);
}

/**
 * Шинэ custom media үүсгэх
 */
export async function createCustomMedia(
  getToken: () => Promise<string | null>,
  data: Omit<CustomMediaItem, "id" | "createdAt" | "updatedAt">,
): Promise<CustomMediaItem> {
  return apiRequest<CustomMediaItem>("/custom-media", getToken, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Custom media устгах
 */
export async function deleteCustomMedia(
  getToken: () => Promise<string | null>,
  mediaId: string,
): Promise<void> {
  await apiRequest<void>(
    `/custom-media/${encodeURIComponent(mediaId)}`,
    getToken,
    {
      method: "DELETE",
    },
  );
}

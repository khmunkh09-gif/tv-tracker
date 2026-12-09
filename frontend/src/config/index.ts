// Энэ файл фронтендын тохиргоог (configuration) агуулна.
// API URL, хугацаа, зэрэг тохиргоог энд бүрэн удирдана.

/**
 * API байн ба хаяг
 * Production-д NEXT_PUBLIC_API_URL environment variable-р дамжуулна
 */
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"
).replace(/\/$/, "");

/**
 * API версийн prefix
 */
export const API_VERSION = "/api/v1";

/**
 * Хугацааны тохиргоо (millisecond)
 */
export const TIMEOUTS = {
  DEFAULT: 30000,
  LONG: 60000,
};

/**
 * LocalStorage түлхүүрүүд
 */
export const STORAGE_KEYS = {
  LANGUAGE: "cinemora_language",
  THEME: "cinemora_theme",
  WATCHLIST_PREFIX: "cinemora_watchlist_",
  PROGRESS_PREFIX: "cinemora_progress_",
  EPISODES_PREFIX: "cinemora_episodes_",
} as const;

/**
 * Хуудасны талаарх мэдээлэл (SEO, metadata)
 */
export const SITE_CONFIG = {
  name: "CINEMORA",
  title: "CINEMORA — Movies & Series",
  description:
    "Discover movies and series, track your watch progress, and save your favorites with CINEMORA.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;

/**
 * Clerk тохиргоо
 */
export const CLERK_CONFIG = {
  appearance: {
    variables: {
      colorPrimary: "#f43f5e",
      colorBackground: "#11131a",
      colorText: "#f8fafc",
      colorInputBackground: "#191c26",
      colorInputText: "#f8fafc",
    },
  },
} as const;

/**
 * Нүүр хуудсан дээр үзүүлэх онцлох бүтээлийн тоо
 */
export const HERO_ITEMS_LIMIT = 2;

/**
 * Каталог дээр нэг хуудас болгон үзүүлэх бүтээлийн тоо
 */
export const CATALOG_PAGE_SIZE = 20;
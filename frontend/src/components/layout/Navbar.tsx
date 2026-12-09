"use client";

import { useTranslation } from "@/context";
import { Button } from "@/components/ui";
import type { TypeFilter } from "@/types";

/**
 * Navbar - Үндсэн навигацийн mora
 *
 * Хайлт, төрөл/жанрын шүүлтүүр, хэл/загвар солилцоо,
 * watchlist болон custom media нээх товчнуудыг агуулна.
 */

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeType: TypeFilter;
  onTypeChange: (type: TypeFilter) => void;
  watchlistCount: number;
  onOpenWatchlist: () => void;
  onOpenCustomMedia: () => void;
}

const NAV_TYPES = [
  { key: "All", labelKey: "nav.all" },
  { key: "Movie", labelKey: "nav.movie" },
  { key: "TV Show", labelKey: "nav.series" },
] as const;

export function Navbar({
  searchQuery = "",
  onSearchChange,
  activeType,
  onTypeChange,
  watchlistCount = 0,
  onOpenWatchlist,
  onOpenCustomMedia,
}: NavbarProps) {
  const { language, setLanguage, theme, setTheme, t } = useTranslation();

  return (
    <header className="app-header sticky top-0 z-40 border-b border-white/8 bg-charcoal/90 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        {/* Logo болон Төрөл шүүлтүүр */}
        <div className="flex items-center justify-between gap-5">
          <a
            href="#"
            onClick={() => onTypeChange("All")}
            className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
            aria-label="CINEMORA"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-rose-400 to-rose-700 text-base font-black tracking-tighter text-white shadow-lg shadow-rose-950/50 transition-transform group-hover:scale-105">
              C
            </span>
            <span className="text-lg font-extrabold tracking-[0.17em] text-white sm:text-xl">
              CINEMORA
            </span>
          </a>

          <nav
            aria-label={t("nav.aria")}
            className="flex items-center gap-1 rounded-full border border-white/8 bg-white/[0.035] p-1"
          >
            {NAV_TYPES.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => onTypeChange(item.key)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all sm:px-3.5 sm:text-sm ${
                  activeType === item.key
                    ? "bg-rose-500 text-white shadow-md shadow-rose-950/40"
                    : "text-slate-400 hover:bg-white/6 hover:text-white"
                }`}
              >
                {t(item.labelKey)}
              </button>
            ))}
          </nav>
        </div>

        {/* Хайлт, Хэл, Загвар, Watchlist, Custom Media */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {/* Хайлтын талбар */}
          <div className="relative min-w-0 flex-1 sm:w-56 sm:flex-initial">
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={t("nav.search")}
              aria-label={t("nav.searchLabel")}
              className="w-full rounded-xl border border-white/9 bg-white/4 py-2 pl-3.5 pr-9 text-sm text-white placeholder:text-slate-500 transition focus:border-rose-400/60 focus:bg-white/6 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label={t("nav.clearSearch")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md px-1.5 py-0.5 text-xs text-slate-400 hover:bg-white/10 hover:text-white"
              >
                ×
              </button>
            )}
          </div>

          {/* Үргэлжлүүлэх болон Ангийн явц ссылгууд (mobile-д нуугдана) */}
          <a
            href="#continue-watching"
            className="hidden rounded-xl border border-white/8 bg-white/[0.035] px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-white/20 hover:text-white md:inline-flex"
          >
            {t("nav.continue")}
          </a>
          <a
            href="#episode-tracker"
            className="hidden rounded-xl border border-white/8 bg-white/[0.035] px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-white/20 hover:text-white md:inline-flex"
          >
            {t("nav.episodes")}
          </a>

          {/* Хэл солих товч */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLanguage(language === "mn" ? "en" : "mn")}
            aria-label={language === "mn" ? t("nav.switchToEnglish") : t("nav.switchToMongolian")}
            aria-pressed={language === "en"}
            className="inline-flex items-center gap-1.5"
          >
            <span aria-hidden="true">文</span>
            {language === "mn" ? "MN" : "EN"}
          </Button>

          {/* Загвар солих товч */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? t("nav.switchToLight") : t("nav.switchToDark")}
            aria-pressed={theme === "light"}
            className="inline-flex h-9 w-9 items-center justify-center"
          >
            <span aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span>
          </Button>

          {/* Custom Media нэмэх товч */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onOpenCustomMedia}
            aria-label={t("customMedia.add")}
            className="inline-flex items-center gap-2 border border-sky-400/25 bg-sky-500/10 text-sky-100 hover:border-sky-400/50 hover:bg-sky-500/20"
          >
            <span>✦</span>
            <span>{t("customMedia.add")}</span>
          </Button>

          {/* Watchlist нээх товч */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onOpenWatchlist}
            aria-label={t("nav.watchlist")}
            className="inline-flex items-center gap-2 border border-rose-400/25 bg-rose-500/10 text-rose-100 hover:border-rose-400/50 hover:bg-rose-500/20"
          >
            <span>{t("nav.watchlist")}</span>
            <span className="rounded-full bg-rose-400/15 px-2 py-0.5 text-xs font-bold text-rose-200">
              {watchlistCount}
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
}
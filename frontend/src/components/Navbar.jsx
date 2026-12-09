"use client";

import { useTranslation } from "@/components/LanguageProvider";

const NAV_TYPES = [
  { key: "All", labelKey: "nav.all" },
  { key: "Movie", labelKey: "nav.movie" },
  { key: "TV Show", labelKey: "nav.series" },
];

export default function Navbar({
  searchQuery = "",
  onSearchChange,
  activeType,
  onTypeChange,
  watchlistCount = 0,
  onOpenWatchlist,
  onOpenCustomMedia,
}) {
  const { language, setLanguage, theme, setTheme, t } = useTranslation();

  return (
    <header className="app-header sticky top-0 z-40 border-b border-white/8 bg-charcoal/90 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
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
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all sm:px-3.5 sm:text-sm ${activeType === item.key
                  ? "bg-rose-500 text-white shadow-md shadow-rose-950/40"
                  : "text-slate-400 hover:bg-white/6 hover:text-white"
                  }`}
              >
                {t(item.labelKey)}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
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

          <button
            type="button"
            onClick={() => setLanguage(language === "mn" ? "en" : "mn")}
            aria-label={language === "mn" ? t("nav.switchToEnglish") : t("nav.switchToMongolian")}
            aria-pressed={language === "en"}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/9 bg-white/4 px-3 py-2 text-xs font-bold tracking-wide text-slate-200 transition hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-white"
          >
            <span aria-hidden="true">文</span>
            {language === "mn" ? "MN" : "EN"}
          </button>

          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? t("nav.switchToLight") : t("nav.switchToDark")}
            aria-pressed={theme === "light"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/9 bg-white/4 text-sm text-slate-200 transition hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-white"
          >
            <span aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCustomMedia}
            className="inline-flex items-center gap-2 rounded-xl border border-sky-400/25 bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-100 transition hover:border-sky-400/50 hover:bg-sky-500/20 sm:text-sm"
            aria-label={t("customMedia.add")}
          >
            <span>✦</span>
            <span>{t("customMedia.add")}</span>
          </button>

          <button
            type="button"
            onClick={onOpenWatchlist}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-400/25 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-100 transition hover:border-rose-400/50 hover:bg-rose-500/20 sm:text-sm"
          >
            <span>{t("nav.watchlist")}</span>
            <span className="rounded-full bg-rose-400/15 px-2 py-0.5 text-xs font-bold text-rose-200">
              {watchlistCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

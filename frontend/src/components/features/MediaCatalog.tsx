"use client";

import { useTranslation } from "@/context";
import { Button } from "@/components/ui";
import { FilterBar } from "@/components/common";
import { MediaCard } from "./MediaCard";
import type { MediaItem, TypeFilter, GenreFilter } from "@/types";

/**
 * MediaCatalog - Бүтээлийн каталог (Grid layout)
 * Хайлт, шүүлтүүр, эрэмбэлэх, картуудын grid
 */

interface MediaCatalogProps {
  items: MediaItem[];
  totalCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeType: TypeFilter;
  onTypeChange: (type: TypeFilter) => void;
  activeGenre: GenreFilter;
  onGenreChange: (genre: GenreFilter) => void;
  sortBy: string;
  onSortChange: (sortBy: string) => void;
  progressMap: Record<string, number>;
  watchlistIds: string[];
  onToggleWatchlist: (mediaId: string) => void;
  onOpenDetail: (item: MediaItem, showTrailer: boolean) => void;
  onQuickStartWatch: (item: MediaItem) => void;
  onResetFilters: () => void;
}

export function MediaCatalog({
  items = [],
  totalCount,
  searchQuery = "",
  onSearchChange,
  activeType,
  onTypeChange,
  activeGenre,
  onGenreChange,
  sortBy,
  onSortChange,
  progressMap,
  watchlistIds,
  onToggleWatchlist,
  onOpenDetail,
  onQuickStartWatch,
  onResetFilters,
}: MediaCatalogProps) {
  const { t } = useTranslation();
  const hasActiveFilter =
    searchQuery.trim() !== "" || activeType !== "All" || activeGenre !== "All";

  const handleClearAll = () => {
    onSearchChange("");
    onResetFilters();
  };

  return (
    <section
      id="catalog"
      aria-labelledby="catalog-heading"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
    >
      {/* Гарчиг, илэрцийн тоо ба эрэмбэлэх сонголт */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-rose-300">
            {t("catalog.eyebrow")}
          </p>
          <h2
            id="catalog-heading"
            className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
          >
            {t("catalog.heading")}
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {t("catalog.count", { total: totalCount, shown: items.length })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label
            htmlFor="sort-select"
            className="text-xs font-medium text-slate-400"
          >
            {t("catalog.sort")}
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="rounded-xl border border-white/10 bg-charcoal px-3.5 py-2 text-xs font-semibold text-white focus:border-accent focus:outline-none sm:text-sm"
          >
            <option value="rating">{t("catalog.sortRating")}</option>
            <option value="year">{t("catalog.sortYear")}</option>
            <option value="title">{t("catalog.sortTitle")}</option>
          </select>

          {hasActiveFilter && (
            <Button variant="secondary" size="sm" onClick={onResetFilters}>
              {t("catalog.clearFilters")}
            </Button>
          )}
        </div>
      </div>

      {/* Төрөл ба Жанрын шүүлтүүр */}
      <FilterBar
        activeType={activeType}
        onTypeChange={onTypeChange}
        activeGenre={activeGenre}
        onGenreChange={onGenreChange}
      />

      {/* Хайлтын илэрц эсвэл хоосон мэдэгдэл */}
      {items.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-white/15 bg-charcoal/50 p-10 text-center">
          <p className="text-base font-bold text-white">
            {t("catalog.noResults")}
          </p>
          <p className="mt-1 text-sm text-slate-400">
            {t("catalog.noResultsDetail", { query: searchQuery })}
          </p>
          <Button variant="primary" size="sm" className="mt-4" onClick={handleClearAll}>
            {t("catalog.showAll")}
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <MediaCard
              key={item.id}
              item={item}
              progress={progressMap?.[item.id] || 0}
              isInWatchlist={Boolean(watchlistIds?.includes(item.id))}
              onToggleWatchlist={onToggleWatchlist}
              onOpenDetail={onOpenDetail}
              onQuickStartWatch={onQuickStartWatch}
            />
          ))}
        </div>
      )}
    </section>
  );
}
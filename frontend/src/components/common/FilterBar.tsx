"use client";

import { useTranslation } from "@/context";
import { TYPE_FILTERS, GENRE_FILTERS, type TypeFilter, type GenreFilter } from "@/data";

/**
 * FilterBar - Төрөл ба Жанрын шүүлтүүр
 * Каталог дээр харагдана
 */

interface FilterBarProps {
  activeType: TypeFilter;
  onTypeChange: (type: TypeFilter) => void;
  activeGenre: GenreFilter;
  onGenreChange: (genre: GenreFilter) => void;
}

export function FilterBar({
  activeType,
  onTypeChange,
  activeGenre,
  onGenreChange,
}: FilterBarProps) {
  const { t } = useTranslation();

  return (
    <div className="mt-6 space-y-4">
      {/* Төрөл */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
          {t("catalog.type")}
        </span>
        {TYPE_FILTERS.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => onTypeChange(type)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
              activeType === type
                ? "bg-red-600 text-obsidian"
                : "border border-white/10 bg-charcoal text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {t(`type.${type === "TV Show" ? "series" : type.toLowerCase()}`)}
          </button>
        ))}
      </div>

      {/* Жанр */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
          {t("catalog.genre")}
        </span>
        {GENRE_FILTERS.map((genre) => (
          <button
            key={genre}
            type="button"
            onClick={() => onGenreChange(genre)}
            className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
              activeGenre === genre
                ? "bg-accent text-white shadow-sm"
                : "border border-white/10 bg-charcoal/80 text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {genre === "All"
              ? t("catalog.allGenres")
              : t(`genre.${genre.toLowerCase().replace(/[^a-z]+/g, "-")}`)}
          </button>
        ))}
      </div>
    </div>
  );
}
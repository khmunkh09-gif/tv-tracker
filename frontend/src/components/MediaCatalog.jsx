// src/components/MediaCatalog.js
"use client";

import { GENRE_FILTERS, TYPE_FILTERS } from "@/data/mediaData";
import { useTranslation } from "@/components/LanguageProvider";
import MediaCard from "./MediaCard";

export default function MediaCatalog({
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
}) {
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
                        <button
                            type="button"
                            onClick={onResetFilters}
                            className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white sm:text-sm"
                        >
                            {t("catalog.clearFilters")}
                        </button>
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
                    <button
                        type="button"
                        onClick={handleClearAll}
                        className="mt-4 rounded-xl bg-accent px-4 py-2 text-xs font-bold text-white transition hover:bg-rose-500 sm:text-sm"
                    >
                        {t("catalog.showAll")}
                    </button>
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

// 2. ТӨРӨЛ БА ЖАНРЫН ШҮҮЛТҮҮР
function FilterBar({ activeType, onTypeChange, activeGenre, onGenreChange }) {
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
                        className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${activeType === type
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
                        className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${activeGenre === genre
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

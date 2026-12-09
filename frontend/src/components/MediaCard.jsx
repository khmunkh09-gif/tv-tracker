// src/components/MediaCard.js
"use client";

import { useTranslation } from "@/components/LanguageProvider";

export default function MediaCard({
    item,
    progress = 0,
    isInWatchlist = false,
    onToggleWatchlist,
    onOpenDetail,
    onQuickStartWatch,
}) {
    const { t } = useTranslation();
    if (!item) return null;

    const safeProgress = Math.min(100, Math.max(0, progress));
    const watchlistLabel = isInWatchlist
        ? t("catalog.remove")
        : t("catalog.add");

    return (
        <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-charcoal transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/60">
            <div>
                {/* Постер, төрөл, үнэлгээ ба гарчиг */}
                <CardPoster item={item} onOpen={() => onOpenDetail(item, false)} />

                {/* Үзэлтийн явцын зураас */}
                <div className="h-1.5 w-full bg-white/5">
                    <div
                        className="h-full bg-accent transition-all duration-300"
                        style={{ width: `${safeProgress}%` }}
                    />
                </div>

                {/* Он, хугацаа, тайлбар ба жанр */}
                <div className="space-y-3 p-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>
                            {item.year} • {item.duration}
                        </span>
                        <span>
                            {safeProgress > 0
                                ? t("catalog.watched", { progress: safeProgress })
                                : t("catalog.new")}
                        </span>
                    </div>

                    <p className="line-clamp-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {item.synopsis}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                        {item.genres?.slice(0, 3).map((genre) => (
                            <span
                                key={genre}
                                className="rounded-md bg-elevated px-2 py-0.5 text-[11px] font-medium text-slate-300"
                            >
                                {t(`genre.${genre.toLowerCase().replace(/[^a-z]+/g, "-")}`)}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Доод үйлдлийн товчнууд */}
            <div className="flex items-center gap-2 border-t border-white/10 bg-black/25 p-3">
                <button
                    type="button"
                    onClick={() => onQuickStartWatch(item)}
                    className="flex-1 rounded-xl bg-accent px-3 py-2 text-xs font-bold text-white transition hover:bg-rose-500"
                >
                    {safeProgress > 0 ? t("continue.resume") : t("catalog.watch")}
                </button>

                <button
                    type="button"
                    onClick={() => onOpenDetail(item, true)}
                    className="rounded-xl border border-white/15 bg-elevated px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/30 hover:text-white"
                >
                    {t("catalog.trailer")}
                </button>

                <button
                    type="button"
                    onClick={() => onToggleWatchlist(item.id)}
                    aria-label={watchlistLabel}
                    title={watchlistLabel}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${isInWatchlist
                        ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                        : "border-white/15 bg-elevated text-slate-200 hover:border-white/30 hover:text-white"
                        }`}
                >
                    {isInWatchlist ? "✓" : "+"}
                </button>
            </div>
        </article>
    );
}

// 2. КАРТЫН ПОСТЕР ХЭСЭГ
function CardPoster({ item, onOpen }) {
    const { t } = useTranslation();
    const posterSrc = item.poster || item.backdrop;
    const typeLabel = item.type === "Movie" ? t("catalog.typeMovie") : t("catalog.typeSeries");
    const ratingText =
        typeof item.rating === "number" ? item.rating.toFixed(1) : item.rating;

    return (
        <div
            onClick={onOpen}
            className="media-poster relative flex h-56 cursor-pointer flex-col justify-between overflow-hidden bg-elevated p-4"
        >
            {posterSrc && (
                <img
                    src={posterSrc}
                    alt={item.posterAlt || item.title}
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
            )}

            {/* Текст тод харагдах харанхуй ба өнгөт давхаргууд */}
            <div className="absolute inset-0 bg-linear-to-t from-charcoal via-black/45 to-black/35" />
            <div
                className={`absolute inset-0 bg-linear-to-r ${item.accentGradient || ""} opacity-50`}
            />

            {/* Төрөл ба үнэлгээ */}
            <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="rounded-md bg-black/65 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    {typeLabel}
                </span>
                <span className="rounded-md bg-black/65 px-2 py-1 text-xs font-bold text-amber-400 backdrop-blur-sm">
                    ★ {ratingText}
                </span>
            </div>

            {/* Тэмдэглэгээ ба нэр */}
            <div className="relative z-10">
                {item.badge && (
                    <span className="inline-block rounded-full border border-white/20 bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-slate-100 backdrop-blur-sm">
                        {item.badge}
                    </span>
                )}
                <h3 className="mt-2 line-clamp-1 text-lg font-extrabold text-white drop-shadow transition-colors group-hover:text-accentSoft">
                    {item.title}
                </h3>
            </div>
        </div>
    );
}

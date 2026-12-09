// src/components/HeroSpotlight.js
"use client";

import { useTranslation } from "@/components/LanguageProvider";

// Арын дэвсгэрт зураг эсвэл өнгөний градиент сонгоно
function getHeroBackground(item) {
    const rawBg = item.accentGradient?.trim() || "";
    const isCustomUrl = /^(https?:\/\/|\/)/.test(rawBg);

    return {
        bgImageSrc: isCustomUrl ? rawBg : item.backdrop || item.poster || "",
        gradientClass: isCustomUrl ? "" : rawBg,
    };
}

// 1. ОНЦЛОХ БҮТЭЭЛИЙН ХЭСЭГ (HERO)
export default function HeroSpotlight({
    featuredItems = [], // Онцлох кино/цувралуудын жагсаалт
    activeIndex,        // Одоо харагдаж буй бүтээлийн дугаар (0, 1...)
    onSelectIndex,      // Өөр онцлох бүтээл рүү шилжүүлэх функц
    watchlistIds = [],  // Миний жагсаалтад хадгалсан ID-нууд
    onToggleWatchlist,  // Жагсаалтад нэмэх / хасах функц
    onOpenDetail,       // Дэлгэрэнгүй эсвэл трейлер цонх нээх функц
}) {
    const { t } = useTranslation();
    if (!featuredItems.length) return null;

    const current = featuredItems[activeIndex] || featuredItems[0];
    const isSaved = watchlistIds.includes(current.id);
    const ratingText =
        typeof current.rating === "number"
            ? current.rating.toFixed(1)
            : current.rating;

    return (
        <section
            aria-label={t("hero.aria")}
            className="cinemora-hero relative overflow-hidden border-b border-white/8 bg-[#0b0d13]"
        >
            {/* Арын постер зураг ба харанхуй давхаргууд */}
            <HeroBackdrop item={current} />

            <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:flex-row lg:items-end lg:px-8 lg:py-20">
                {/* === ЗҮҮН ТАЛ: Үндсэн мэдээлэл ба Товчнууд === */}
                <div className="max-w-2xl space-y-5">
                    {/* Тэмдэглэгээ, төрөл, үнэлгээ, он, хугацаа */}
                    <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-md bg-accent px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                            {current.badge}
                        </span>
                        <span className="rounded-md border border-white/15 bg-black/50 px-2.5 py-1 text-xs font-medium text-slate-200 backdrop-blur-sm">
                            {current.type === "Movie" ? t("catalog.typeMovie") : t("catalog.typeSeries")}
                        </span>
                        <span className="text-xs font-semibold text-amber-400 sm:text-sm">
                            ★ {ratingText}
                        </span>
                        <span className="text-xs text-slate-300 sm:text-sm">
                            {current.year} • {current.duration}
                        </span>
                    </div>

                    {/* Гарчиг ба товч тайлбар */}
                    <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                        {current.title}
                    </h1>

                    <p className="text-sm font-medium text-rose-200/95 sm:text-base">
                        {current.tagline}
                    </p>

                    <p className="line-clamp-3 text-sm leading-relaxed text-slate-200/90 sm:text-base">
                        {current.synopsis}
                    </p>

                    {/* Жанрууд */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                        {current.genres?.map((genre) => (
                            <span
                                key={genre}
                                className="rounded-full border border-white/15 bg-black/45 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur-sm"
                            >
                                {t(`genre.${genre.toLowerCase().replace(/[^a-z]+/g, "-")}`)}
                            </span>
                        ))}
                    </div>

                    {/* Үйлдлийн 3 товч */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => onOpenDetail(current, true)}
                            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white shadow-glow transition hover:bg-rose-500 active:scale-[0.99]"
                        >
                            ▶ {t("hero.play")}
                        </button>

                        <button
                            type="button"
                            onClick={() => onOpenDetail(current, false)}
                            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
                        >
                            {t("hero.details")}
                        </button>

                        <button
                            type="button"
                            onClick={() => onToggleWatchlist(current.id)}
                            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold backdrop-blur-sm transition ${isSaved
                                ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30"
                                : "border-white/15 bg-black/45 text-slate-200 hover:border-white/30 hover:text-white"
                                }`}
                        >
                            {isSaved ? t("hero.saved") : t("hero.add")}
                        </button>
                    </div>
                </div>

                {/* === БАРУУН ТАЛ: Өөр онцлох бүтээл сонгох жагсаалт === */}
                <SpotlightSwitcher
                    items={featuredItems}
                    activeIndex={activeIndex}
                    onSelect={onSelectIndex}
                />
            </div>
        </section>
    );
}

// 2. АРЫН ЗУРАГ БА ХАРАНХУЙ ДАВХАРГА
function HeroBackdrop({ item }) {
    const { bgImageSrc, gradientClass } = getHeroBackground(item);

    return (
        <>
            {bgImageSrc ? (
                <img
                    src={bgImageSrc}
                    alt={item.posterAlt || item.title}
                    className="absolute inset-0 h-full w-full object-cover object-center opacity-45 transition-all duration-500"
                />
            ) : (
                <div
                    className={`absolute inset-0 bg-linear-to-r ${gradientClass} opacity-90 transition-all duration-500`}
                />
            )}

            {/* Цагаан текстийг тод уншигдуулах градиент сүүдэр */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_55%)]" />
            <div className="absolute inset-0 bg-linear-to-r from-obsidian via-obsidian/65 to-obsidian/30" />
            <div className="absolute inset-0 bg-linear-to-t from-obsidian via-transparent to-obsidian/45" />
        </>
    );
}

// 3. ОНЦЛОХ БҮТЭЭЛ СОНГОХ ЖАГСААЛТ
function SpotlightSwitcher({ items, activeIndex, onSelect }) {
    const { t } = useTranslation();
    return (
        <div className="flex flex-row gap-2.5 overflow-x-auto pb-1 lg:w-72 lg:flex-col lg:overflow-visible lg:pb-0">
            {items.map((item, idx) => {
                const selected = idx === activeIndex;

                return (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelect(idx)}
                        className={`min-w-44 flex-1 rounded-2xl border p-3.5 text-left backdrop-blur-md transition-all duration-200 lg:min-w-0 lg:flex-initial ${selected
                            ? "border-accent bg-elevated/95 shadow-lg shadow-black/50"
                            : "border-white/10 bg-black/45 opacity-80 hover:border-white/25 hover:opacity-100"
                            }`}
                    >
                        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            <span>{item.type === "Movie" ? t("catalog.typeMovie") : t("catalog.typeSeries")}</span>
                            <span className="text-amber-400">★ {item.rating}</span>
                        </div>
                        <p className="mt-1 line-clamp-1 text-sm font-bold text-white">
                            {item.title}
                        </p>
                    </button>
                );
            })}
        </div>
    );
}

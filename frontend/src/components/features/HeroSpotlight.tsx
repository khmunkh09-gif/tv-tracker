"use client";

import { useTranslation } from "@/context";
import { Button } from "@/components/ui";
import { HeroBackdrop, SpotlightSwitcher } from "@/components/common";
import type { MediaItem } from "@/types";

/**
 * HeroSpotlight - Нүүр хуудсан дээрх онцлох бүтээл (Hero section)
 * Арын зураг, мэдээлэл, үйлдлийн товчнууд, switcher
 */

interface HeroSpotlightProps {
  featuredItems: MediaItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  watchlistIds: string[];
  onToggleWatchlist: (mediaId: string) => void;
  onOpenDetail: (item: MediaItem, showTrailer: boolean) => void;
}

export function HeroSpotlight({
  featuredItems = [],
  activeIndex,
  onSelectIndex,
  watchlistIds = [],
  onToggleWatchlist,
  onOpenDetail,
}: HeroSpotlightProps) {
  const { t } = useTranslation();
  if (!featuredItems.length) return null;

  const current = featuredItems[activeIndex] || featuredItems[0];
  const isSaved = watchlistIds.includes(current.id);
  const ratingText =
    typeof current.rating === "number" ? current.rating.toFixed(1) : current.rating;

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
            <Button
              variant="primary"
              size="lg"
              className="shadow-glow"
              onClick={() => onOpenDetail(current, true)}
            >
              ▶ {t("hero.play")}
            </Button>

            <Button
              variant="secondary"
              size="lg"
              onClick={() => onOpenDetail(current, false)}
            >
              {t("hero.details")}
            </Button>

            <Button
              variant={isSaved ? "danger" : "secondary"}
              size="lg"
              onClick={() => onToggleWatchlist(current.id)}
            >
              {isSaved ? t("hero.saved") : t("hero.add")}
            </Button>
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
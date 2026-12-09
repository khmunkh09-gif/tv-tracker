"use client";

import { useTranslation } from "@/context";
import { Button } from "@/components/ui";
import { CardPoster } from "@/components/common";
import type { MediaItem } from "@/types";

/**
 * MediaCard - Каталог дээрх нэг бүтээлийн карт
 * Постер, явц, үйлдлийн товчнууд (Үзэх, Трейлер, Watchlist)
 */

interface MediaCardProps {
  item: MediaItem;
  progress: number;
  isInWatchlist: boolean;
  onToggleWatchlist: (mediaId: string) => void;
  onOpenDetail: (item: MediaItem, showTrailer: boolean) => void;
  onQuickStartWatch: (item: MediaItem) => void;
}

export function MediaCard({
  item,
  progress = 0,
  isInWatchlist = false,
  onToggleWatchlist,
  onOpenDetail,
  onQuickStartWatch,
}: MediaCardProps) {
  const { t } = useTranslation();
  if (!item) return null;

  const safeProgress = Math.min(100, Math.max(0, progress));
  const watchlistLabel = isInWatchlist ? t("catalog.remove") : t("catalog.add");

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
        <Button
          variant="primary"
          size="sm"
          className="flex-1"
          onClick={() => onQuickStartWatch(item)}
        >
          {safeProgress > 0 ? t("continue.resume") : t("catalog.watch")}
        </Button>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => onOpenDetail(item, true)}
        >
          {t("catalog.trailer")}
        </Button>

        <Button
          variant={isInWatchlist ? "danger" : "secondary"}
          size="sm"
          onClick={() => onToggleWatchlist(item.id)}
          aria-label={watchlistLabel}
          title={watchlistLabel}
        >
          {isInWatchlist ? "✓" : "+"}
        </Button>
      </div>
    </article>
  );
}
"use client";

import { useTranslation } from "@/context";
import type { MediaItem } from "@/types";

/**
 * CardPoster - Картын постер хэсэг
 * Зураг, төрөл, үнэлгээ, гарчиг ба badge харуулна
 */

interface CardPosterProps {
  item: MediaItem;
  onOpen: () => void;
}

export function CardPoster({ item, onOpen }: CardPosterProps) {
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
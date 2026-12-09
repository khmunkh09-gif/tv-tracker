"use client";

import { useTranslation } from "@/context";
import type { MediaItem } from "@/types";

/**
 * SpotlightSwitcher - Онцлох бүтээл сонгох жагсаалт
 * Horizontal scroll (mobile) / Vertical list (desktop)
 */

interface SpotlightSwitcherProps {
  items: MediaItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function SpotlightSwitcher({ items, activeIndex, onSelect }: SpotlightSwitcherProps) {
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
            className={`min-w-44 flex-1 rounded-2xl border p-3.5 text-left backdrop-blur-md transition-all duration-200 lg:min-w-0 lg:flex-initial ${
              selected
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
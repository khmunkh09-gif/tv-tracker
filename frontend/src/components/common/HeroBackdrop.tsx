"use client";

import type { MediaItem } from "@/types";

/**
 * HeroBackdrop - Hero хэсгийн арын зураг ба градиент
 * Dark/Light загвар дэмждэг
 */

interface HeroBackdropProps {
  item: MediaItem;
}

/**
 * Арын дэвсгэрт зураг эсвэл градиент сонгох
 */
function getHeroBackground(item: MediaItem) {
  const rawBg = item.accentGradient?.trim() || "";
  const isCustomUrl = /^(https?:\/\/|\/)/.test(rawBg);

  return {
    bgImageSrc: isCustomUrl ? rawBg : item.backdrop || item.poster || "",
    gradientClass: isCustomUrl ? "" : rawBg,
  };
}

export function HeroBackdrop({ item }: HeroBackdropProps) {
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
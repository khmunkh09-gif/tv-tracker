"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "@/context";
import { Button } from "@/components/ui";
import type { MediaItem } from "@/types";

/**
 * DetailTrailerModal - Дэлгэрэнгүй мэдээлэл ба Трейлер цонх
 * Постер/Трейлер toggle, мэдээлэл, жанр, дүрүүд, явц, watchlist товч
 */

interface DetailTrailerModalProps {
  item: MediaItem | null;
  initialShowTrailer: boolean;
  progress: number;
  isInWatchlist: boolean;
  onClose: () => void;
  onToggleWatchlist: (mediaId: string) => void;
  onUpdateProgress: (mediaId: string, progress: number) => void;
}

export function DetailTrailerModal({
  item,
  initialShowTrailer = false,
  progress = 0,
  isInWatchlist = false,
  onClose,
  onToggleWatchlist,
  onUpdateProgress,
}: DetailTrailerModalProps) {
  const { t } = useTranslation();
  const [isPlayingTrailer, setIsPlayingTrailer] = useState(initialShowTrailer);

  // Escape товч дарахад цонхыг хаана
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const savedStatus = isInWatchlist;

  // Трейлер тоглуулж эхлэхэд явц 0% байвал 15% болгоно
  const handleStartTrailer = () => {
    setIsPlayingTrailer(true);
    if (progress === 0) onUpdateProgress?.(item.id, 15);
  };

  return (
    // Арын бүдэг дэвсгэр (дарахад цонх хаагдана)
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-4"
    >
      {/* Гол цонх (дотор нь дарахад хаагдахгүй) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/[0.1] bg-charcoal shadow-2xl shadow-black/50"
      >
        {/* === ДЭЭД ХЭСЭГ: Трейлер видео эсвэл Постер танилцуулга === */}
        {isPlayingTrailer && item.trailerEmbedUrl ? (
          <TrailerPlayer
            item={item}
            onBack={() => setIsPlayingTrailer(false)}
            onClose={onClose}
          />
        ) : (
          <PosterHero
            item={item}
            onPlay={handleStartTrailer}
            onClose={onClose}
          />
        )}

        {/* === ДООД ХЭСЭГ: Тайлбар, Жанр, Дүрүүд ба Тохиргоо === */}
        <div className="space-y-5 p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            {item.synopsis}
          </p>

          {/* Жанр ба Гол дүрүүд */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-elevated p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
                {t("modal.genre")}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {item.genres?.map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-white/15 bg-charcoal px-3 py-1 text-xs font-medium text-white"
                  >
                    {t(`genre.${genre.toLowerCase().replace(/[^a-z]+/g, "-")}`)}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-elevated p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
                {t("modal.cast")}
              </p>
              <p className="mt-2 text-sm font-medium text-white">
                {item.cast?.join(", ")}
              </p>
            </div>
          </div>

          {/* Үзэлтийн явц гулсуураар тохируулах хэсэг */}
          {onUpdateProgress && (
            <div className="rounded-2xl border border-white/10 bg-elevated p-4">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-200">{t("modal.progress")}</span>
                <span className="font-bold text-rose-400">{progress}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(e) =>
                  onUpdateProgress(item.id, Number(e.target.value))
                }
                aria-label={t("modal.progressLabel")}
                className="mt-2.5 h-2 w-full cursor-pointer accent-accent-rose"
              />
            </div>
          )}

          {/* Доод хөлийн товчнууд (Жагсаалтад нэмэх ба Хаах) */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <Button
              variant={savedStatus ? "danger" : "primary"}
              onClick={() => onToggleWatchlist(item.id)}
            >
              {savedStatus ? t("modal.saved") : t("modal.add")}
            </Button>

            <Button variant="secondary" onClick={onClose}>
              {t("modal.close")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. ТРЕЙЛЕР ВИДЕО ТОГЛУУЛАГЧ
function TrailerPlayer({ item, onBack, onClose }: { item: MediaItem; onBack: () => void; onClose: () => void }) {
  const { t } = useTranslation();
  return (
    <div className="relative aspect-video w-full bg-black">
      <iframe
        src={`${item.trailerEmbedUrl}?autoplay=1`}
        title={`${item.title} — ${t("modal.trailerTitle")}`}
        className="h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />

      <div className="absolute top-3 right-3 flex items-center gap-2">
        <Button variant="secondary" size="sm" onClick={onBack}>
          {t("modal.back")}
        </Button>
        <Button variant="primary" size="sm" onClick={onClose}>
          {t("modal.close")}
        </Button>
      </div>
    </div>
  );
}

// 3. ПОСТЕР БА ТОВЧ ТАНИЛЦУУЛГА
function PosterHero({ item, onPlay, onClose }: { item: MediaItem; onPlay: () => void; onClose: () => void }) {
  const { t } = useTranslation();
  const ratingText =
    typeof item.rating === "number" ? item.rating.toFixed(1) : item.rating;
  const isMovie = item.type === "Movie";
  const gradientClass =
    item.accentGradient || "from-rose-950/60 via-slate-900 to-[#11131a]";

  return (
    <div
      className={`relative flex min-h-64 flex-col justify-between overflow-hidden bg-linear-to-r ${gradientClass} p-5 sm:min-h-80 sm:p-6`}
    >
      {item.backdrop && (
        <>
          <img
            src={item.backdrop}
            alt={item.title}
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#11131a] via-[#11131a]/50 to-black/40" />
        </>
      )}

      {/* Дээд талын тэмдэглэгээ ба хаах товч */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="rounded-lg border border-white/15 bg-black/75 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
          {item.trailerNote || item.badge || "CINEMORA PREVIEW"}
        </span>

        <Button variant="secondary" size="sm" onClick={onClose} aria-label={t("modal.close")}>
          {t("modal.close")}
        </Button>
      </div>

      {/* Гарчиг, үнэлгээ, он, үргэлжлэх хугацаа ба Трейлер товч */}
      <div className="relative z-10 mt-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-100">
            <span className="rounded-md bg-accent px-2.5 py-0.5 font-bold text-white">
              {isMovie ? t("modal.movie") : t("modal.series")}
            </span>
            <span className="rounded-md bg-black/60 px-2 py-0.5 text-amber-300">
              ★ {ratingText}
            </span>
            <span>• {item.year}</span>
            <span>• {item.duration}</span>
          </div>

          <h2 className="mt-2 text-2xl font-black text-white sm:text-4xl">
            {item.title}
          </h2>

          {item.tagline && (
            <p className="mt-1 max-w-xl text-xs text-slate-200 sm:text-sm">
              {item.tagline}
            </p>
          )}
        </div>

        <Button variant="primary" size="lg" onClick={onPlay} className="shadow-lg">
          ▶ {t("modal.playTrailer")}
        </Button>
      </div>
    </div>
  );
}
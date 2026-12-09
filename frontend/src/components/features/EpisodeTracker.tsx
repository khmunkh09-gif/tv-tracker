"use client";

import { useTranslation } from "@/context";
import { Button } from "@/components/ui";
import { SelectField } from "@/components/common";
import type { MediaItem, EpisodeInfo } from "@/types";

/**
 * EpisodeTracker - Цувралын улирал/ангийн явц хэсэг
 * Улирал ба анги сонгох, дараагийн анги руу ахиулах
 */

const DEFAULT_EPISODE: EpisodeInfo = {
  season: 1,
  episode: 1,
  totalSeasons: 2,
  episodesPerSeason: 8,
};

// Тооны урд 0 нэмнэ (жишээ нь: 1 -> "01")
const pad = (num: number) => String(num).padStart(2, "0");

interface EpisodeTrackerProps {
  shows: MediaItem[];
  episodeMap: Record<string, EpisodeInfo>;
  onChangeEpisode: (showId: string, season: number, episode: number, meta: EpisodeInfo) => void;
  onMarkNextEpisode: (showId: string, meta: EpisodeInfo) => void;
}

function EpisodeCard({
  show,
  savedEpisode,
  onChangeEpisode,
  onMarkNextEpisode,
}: {
  show: MediaItem;
  savedEpisode: EpisodeInfo | undefined;
  onChangeEpisode: (showId: string, season: number, episode: number, meta: EpisodeInfo) => void;
  onMarkNextEpisode: (showId: string, meta: EpisodeInfo) => void;
}) {
  const { t } = useTranslation();
  const base = show.defaultEpisode || DEFAULT_EPISODE;
  const current = savedEpisode || {
    season: base.season,
    episode: base.episode,
  };

  // Нийт анги, үзсэн ангийн тоо ба хувь тооцоолно
  const totalEpisodes = base.totalSeasons * base.episodesPerSeason;
  const completedEpisodes = Math.min(
    totalEpisodes,
    (current.season - 1) * base.episodesPerSeason + current.episode
  );
  const completionPercent = Math.round(
    (completedEpisodes / totalEpisodes) * 100
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-charcoal p-5 transition hover:border-white/20">
      {/* Цувралын нэр, нийт улирал/анги ба одоогийн төлөв (S01 · E02) */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="rounded-md bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-slate-200">
            {t("episodes.seasons", {
              count: base.totalSeasons,
              episodes: base.episodesPerSeason,
            })}
          </span>
          <h3 className="mt-2 text-lg font-extrabold text-white">
            {show.title}
          </h3>
        </div>

        <div className="text-right">
          <span className="text-sm font-extrabold text-accentSoft">
            S{pad(current.season)} · E{pad(current.episode)}
          </span>
          <p className="text-xs text-slate-400">
            {t("episodes.count", {
              done: completedEpisodes,
              total: totalEpisodes,
              percent: completionPercent,
            })}
          </p>
        </div>
      </div>

      {/* Явцын зураас */}
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-black/50">
        <div
          className="h-full rounded-full bg-accent transition-all duration-300"
          style={{ width: `${completionPercent}%` }}
        />
      </div>

      {/* Улирал болон анги сонгох 2 цэс */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <SelectField
          id={`season-${show.id}`}
          label={t("episodes.seasonLabel")}
          itemLabel={t("episodes.season")}
          count={base.totalSeasons}
          value={current.season}
          onChange={(season) => onChangeEpisode(show.id, season, 1, base)}
        />

        <SelectField
          id={`episode-${show.id}`}
          label={t("episodes.episodeLabel")}
          itemLabel={t("episodes.episode")}
          count={base.episodesPerSeason}
          value={current.episode}
          onChange={(ep) => onChangeEpisode(show.id, current.season, ep, base)}
        />
      </div>

      {/* Дараагийн анги руу ахиулах товч */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3.5">
        <span className="text-xs text-slate-400">
          {t("episodes.nextHint")}
        </span>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onMarkNextEpisode(show.id, base)}
        >
          {t("episodes.next")}
        </Button>
      </div>
    </div>
  );
}

export function EpisodeTracker({
  shows = [],
  episodeMap = {},
  onChangeEpisode,
  onMarkNextEpisode,
}: EpisodeTrackerProps) {
  const { t } = useTranslation();
  if (!shows.length) return null;

  return (
    <section
      id="episode-tracker"
      aria-labelledby="tracker-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* === ДЭЭД ХЭСЭГ: Гарчиг ба тайлбар === */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accentSoft">
            {t("episodes.eyebrow")}
          </p>
          <h2
            id="tracker-heading"
            className="mt-1 text-2xl font-extrabold tracking-tight text-white"
          >
            {t("episodes.heading")}
          </h2>
        </div>

        <p className="text-xs text-slate-400 sm:text-sm">
          {t("episodes.description")}
        </p>
      </div>

      {/* === ДУНД ХЭСЭГ: Цувралуудын карт жагсаалт === */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {shows.map((show) => (
          <EpisodeCard
            key={show.id}
            show={show}
            savedEpisode={episodeMap[show.id]}
            onChangeEpisode={onChangeEpisode}
            onMarkNextEpisode={onMarkNextEpisode}
          />
        ))}
      </div>
    </section>
  );
}
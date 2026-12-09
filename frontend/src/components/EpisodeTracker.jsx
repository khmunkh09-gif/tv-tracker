// src/components/EpisodeTracker.js
"use client";

import { useTranslation } from "@/components/LanguageProvider";

const DEFAULT_EPISODE = {
    season: 1,
    episode: 1,
    totalSeasons: 2,
    episodesPerSeason: 8,
};

// Тооны урд 0 нэмнэ (жишээ нь: 1 -> "01")
const pad = (num) => String(num).padStart(2, "0");

// 1. ЦУВРАЛЫН АНГИЙН ЯВЦЫН ХЭСЭГ
export default function EpisodeTracker({
    shows = [],        // Зөвхөн цувралуудын жагсаалт
    episodeMap = {},   // Цуврал бүрийн одоогийн улирал/анги ({ id: { season, episode } })
    onChangeEpisode,   // Улирал эсвэл анги гараар солих функц
    onMarkNextEpisode, // Дараагийн анги руу 1 алхам ахиулах функц
}) {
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

// 2. НЭГ ЦУВРАЛЫН КАРТ
function EpisodeCard({
    show,
    savedEpisode,
    onChangeEpisode,
    onMarkNextEpisode,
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
                <button
                    type="button"
                    onClick={() => onMarkNextEpisode(show.id, base)}
                    className="rounded-xl bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-accent"
                >
                    {t("episodes.next")}
                </button>
            </div>
        </div>
    );
}

// 3. СОНГОХ ТАЛБАР (Улирал ба Ангид дахин ашиглана)
function SelectField({ id, label, itemLabel, count, value, onChange }) {
    return (
        <div>
            <label
                htmlFor={id}
                className="mb-1 block text-xs font-semibold text-slate-300"
            >
                {label}
            </label>
            <select
                id={id}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="w-full rounded-xl border border-white/10 bg-elevated px-3 py-2 text-sm font-semibold text-white focus:border-accent focus:outline-none"
            >
                {Array.from({ length: count }, (_, i) => i + 1).map((num) => (
                    <option key={num} value={num}>
                        {itemLabel} {num}
                    </option>
                ))}
            </select>
        </div>
    );
}

// src/components/ContinueWatching.js
"use client";

import { useTranslation } from "@/components/LanguageProvider";

export default function ContinueWatching({
    items = [],       // Бүх кино, цувралын жагсаалт
    progressMap = {}, // Бүтээл бүрийн үзэлтийн хувь ({ id: 45 })
    onUpdateProgress, // Явцын хувь шинэчлэх функц
    onOpenDetail,     // Трейлер / дэлгэрэнгүй цонх нээх функц
}) {
    const { t } = useTranslation();
    const watchingItems = items.filter((item) => (progressMap[item.id] || 0) > 0);

    return (
        <section
            id="continue-watching"
            aria-labelledby="continue-heading"
            className="border-y border-white/[0.07] bg-white/[0.018] py-14"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* === ДЭЭД ХЭСЭГ: Гарчиг ба тайлбар === */}
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-rose-300">
                            {t("continue.eyebrow")}
                        </p>
                        <h2
                            id="continue-heading"
                            className="mt-1 text-2xl font-extrabold tracking-tight text-white"
                        >
                            {t("continue.heading")}
                        </h2>
                    </div>

                    <p className="text-xs text-slate-400 sm:text-sm">
                        {t("continue.description")}
                    </p>
                </div>

                {/* === ДУНД ХЭСЭГ: Хоосон мэдэгдэл эсвэл Карт жагсаалт === */}
                {watchingItems.length === 0 ? (
                    <div className="mt-6 rounded-2xl border border-white/10 bg-charcoal p-6 text-sm text-slate-400">
                        {t("continue.empty")}
                    </div>
                ) : (
                    <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {watchingItems.map((item) => (
                            <ContinueCard
                                key={item.id}
                                item={item}
                                progress={progressMap[item.id] || 0}
                                onUpdateProgress={onUpdateProgress}
                                onOpenDetail={onOpenDetail}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

// 2. НЭГ БҮТЭЭЛИЙН КАРТ
function ContinueCard({ item, progress, onUpdateProgress, onOpenDetail }) {
    const { t } = useTranslation();
    const stepBtnClass =
        "rounded-lg border border-white/10 bg-white/[0.035] px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-white/25 hover:text-white";

    return (
        <div className="flex flex-col justify-between rounded-2xl border border-white/8 bg-charcoal/90  p-5 transition hover:border-rose-400/30 hover:shadow-xl hover:shadow-black/20">
            {/* Төрөл, хувь, нэр ба явцын зураас */}
            <div>
                <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-accent/20 px-2.5 py-0.5 text-xs font-bold text-rose-300">
                        {item.type === "Movie" ? t("continue.movie") : t("continue.series")}
                    </span>
                    <span className="text-sm font-extrabold text-white">{progress}%</span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-1 line-clamp-1 text-xs text-slate-400">{item.tagline}</p>

                {/* Явцын хувийг харуулах улаан зураас */}
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-black/50">
                    <div
                        className="h-full rounded-full bg-linear-to-r from-accent to-rose-400 transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Доод удирдлагын товчнууд (-15%, +15%, Цэвэрлэх, Үргэлжлүүлэх) */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-2">
                <div className="flex items-center gap-1.5">
                    {[-15, 15].map((delta) => (
                        <button
                            key={delta}
                            type="button"
                            onClick={() =>
                                onUpdateProgress(
                                    item.id,
                                    Math.min(100, Math.max(0, progress + delta))
                                )
                            }
                            className={stepBtnClass}
                        >
                            {delta > 0 ? `+${delta}%` : `${delta}%`}
                        </button>
                    ))}

                    <button
                        type="button"
                        onClick={() => onUpdateProgress(item.id, 0)}
                        className="rounded-lg border border-white/10 bg-charcoal px-2.5 py-1.5 text-xs font-medium text-slate-400 transition hover:text-rose-300"
                    >
                        {t("continue.clear")}
                    </button>
                </div>

                <button
                    type="button"
                    onClick={() => onOpenDetail(item, true)}
                    className="rounded-xl bg-accent px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-rose-500"
                >
                    {t("continue.resume")}
                </button>
            </div>
        </div>
    );
}

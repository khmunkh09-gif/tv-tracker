// src/components/WatchlistVault.js
"use client";

import { useTranslation } from "@/components/LanguageProvider";

export default function WatchlistVault({
    isOpen,               // Цонх нээлттэй эсэх (true / false)
    onClose,              // Цонх хаах функц
    savedItems = [],      // Хадгалсан кино, цувралын жагсаалт
    onRemoveFromWatchlist,// Жагсаалтаас нэг бүтээл хасах
    onClearWatchlist,     // Жагсаалтыг бүхэлд нь цэвэрлэх
    onOpenDetail,         // Дэлгэрэнгүй эсвэл трейлер цонх нээх
}) {
    const { t } = useTranslation();
    if (!isOpen) return null;

    // Хадгалсан цонхоо хаагаад бүтээлийг нээнэ
    const handleOpenItem = (item, autoPlay) => {
        onClose();
        onOpenDetail(item, autoPlay);
    };

    return (
        // Арын бүдэг дэвсгэр (дарахад цонх хаагдана)
        <div
            role="dialog"
            aria-modal="true"
            aria-label={t("watchlist.aria")}
            onClick={onClose}
            className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
        >
            {/* Баруун талд гарч ирэх хавтан (aside дотор дарахад хаагдахгүй) */}
            <aside
                onClick={(e) => e.stopPropagation()}
                className="flex h-full w-full max-w-md flex-col justify-between border-l border-white/10 bg-charcoal p-6 shadow-2xl"
            >
                {/* === ДЭЭД ХЭСЭГ: Гарчиг ба Хаах (✕) товч === */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accentSoft">
                            {t("watchlist.eyebrow")}
                        </p>
                        <h2 className="mt-0.5 text-xl font-extrabold text-white">
                            {t("nav.watchlist")} ({savedItems.length})
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label={t("watchlist.close")}
                        className="rounded-xl border border-white/10 bg-elevated px-3 py-1.5 text-sm font-bold text-slate-300 transition hover:text-white"
                    >
                        ✕
                    </button>
                </div>

                {/* === ДУНД ХЭСЭГ: Хоосон мэдэгдэл эсвэл Хадгалсан бүтээлүүд === */}
                <div className="my-4 flex-1 space-y-3 overflow-y-auto pr-1">
                    {savedItems.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-white/15 bg-elevated/50 p-8 text-center">
                            <p className="text-sm font-bold text-white">
                                {t("watchlist.empty")}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                {t("watchlist.emptyDetail")}
                            </p>
                        </div>
                    ) : (
                        savedItems.map((item) => (
                            <VaultItemCard
                                key={item.id}
                                item={item}
                                onOpen={handleOpenItem}
                                onRemove={() => onRemoveFromWatchlist(item.id)}
                            />
                        ))
                    )}
                </div>

                {/* === ДООД ХЭСЭГ: Бүгдийг цэвэрлэх ба Болсон товч === */}
                <div className="flex items-center gap-2 border-t border-white/10 pt-4">
                    {savedItems.length > 0 && (
                        <button
                            type="button"
                            onClick={onClearWatchlist}
                            className="rounded-xl border border-white/10 bg-elevated px-3.5 py-2 text-xs font-semibold text-slate-300 transition hover:text-rose-300"
                        >
                            {t("watchlist.clear")}
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={onClose}
                        className="ml-auto rounded-xl bg-accent px-4 py-2 text-xs font-bold text-white transition hover:bg-rose-500"
                    >
                        {t("watchlist.done")}
                    </button>
                </div>
            </aside>
        </div>
    );
}

// 2. ЖАГСААЛТЫН НЭГ БҮТЭЭЛИЙН МӨР
function VaultItemCard({ item, onOpen, onRemove }) {
    const { t } = useTranslation();
    const typeLabel = item.type === "Movie" ? t("catalog.typeMovie") : t("catalog.typeSeries");
    const ratingText =
        typeof item.rating === "number" ? item.rating.toFixed(1) : item.rating;

    return (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-elevated p-3.5">
            {/* Зүүн тал: Дарахад дэлгэрэнгүй мэдээлэл нээгдэнэ */}
            <div onClick={() => onOpen(item, false)} className="min-w-0 flex-1 cursor-pointer">
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <span className="font-bold text-accentSoft">{typeLabel}</span>
                    <span>•</span>
                    <span>★ {ratingText}</span>
                    <span>•</span>
                    <span>{item.year}</span>
                </div>
                <h3 className="mt-0.5 truncate text-sm font-bold text-white hover:underline">
                    {item.title}
                </h3>
            </div>

            {/* Баруун тал: Үзэх ба Хасах товчнууд */}
            <div className="flex items-center gap-1.5">
                <button
                    type="button"
                    onClick={() => onOpen(item, true)}
                    className="rounded-lg bg-accent px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-rose-500"
                >
                    {t("watchlist.watch")}
                </button>

                <button
                    type="button"
                    onClick={onRemove}
                    aria-label={t("watchlist.removeItem", { title: item.title })}
                    className="rounded-lg border border-white/10 bg-charcoal px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-rose-400/40 hover:text-rose-300"
                >
                    {t("watchlist.remove")}
                </button>
            </div>
        </div>
    );
}

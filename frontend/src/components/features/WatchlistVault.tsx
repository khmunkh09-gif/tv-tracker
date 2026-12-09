"use client";

import { useTranslation } from "@/context";
import { Button } from "@/components/ui";
import type { MediaItem } from "@/types";

/**
 * WatchlistVault - Миний жагсаалт (Watchlist) цонх
 * Right slide-out panel, хадгалсан бүтээлүүдийг харуулна
 */

interface WatchlistVaultProps {
  isOpen: boolean;
  onClose: () => void;
  savedItems: MediaItem[];
  onRemoveFromWatchlist: (mediaId: string) => void;
  onClearWatchlist: () => void;
  onOpenDetail: (item: MediaItem, autoPlay: boolean) => void;
}

function VaultItemCard({
  item,
  onOpen,
  onRemove,
}: {
  item: MediaItem;
  onOpen: (item: MediaItem, autoPlay: boolean) => void;
  onRemove: () => void;
}) {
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
        <Button
          variant="primary"
          size="sm"
          onClick={() => onOpen(item, true)}
        >
          {t("watchlist.watch")}
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={onRemove}
          aria-label={t("watchlist.removeItem", { title: item.title })}
        >
          {t("watchlist.remove")}
        </Button>
      </div>
    </div>
  );
}

export function WatchlistVault({
  isOpen,
  onClose,
  savedItems = [],
  onRemoveFromWatchlist,
  onClearWatchlist,
  onOpenDetail,
}: WatchlistVaultProps) {
  const { t } = useTranslation();
  if (!isOpen) return null;

  // Хадгалсан цонхоо хаагаад бүтээлийг нээнэ
  const handleOpenItem = (item: MediaItem, autoPlay: boolean) => {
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

          <Button variant="ghost" size="sm" onClick={onClose} aria-label={t("watchlist.close")}>
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </Button>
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
            <Button variant="ghost" size="sm" onClick={onClearWatchlist}>
              {t("watchlist.clear")}
            </Button>
          )}

          <Button variant="primary" size="sm" className="ml-auto" onClick={onClose}>
            {t("watchlist.done")}
          </Button>
        </div>
      </aside>
    </div>
  );
}
"use client";

import { useTranslation } from "@/context";

/**
 * Footer - Хуудасны талбар
 * CINEMORA брэнд болон санах ой мэдээлэл
 */

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-white/8 bg-surface-dark py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-300 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="font-extrabold tracking-[0.2em] text-white">
            CINEMORA
          </span>
          <span>•</span>
          <span>{t("footer.tagline")}</span>
        </div>
        <p>{t("footer.storage")}</p>
      </div>
    </footer>
  );
}
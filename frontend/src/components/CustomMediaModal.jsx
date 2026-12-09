"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "@/components/LanguageProvider";
import {
  createCustomMedia,
  deleteCustomMedia,
  getCustomMedia,
} from "@/lib/libraryApi";

export default function CustomMediaModal({
  isOpen,
  onClose,
  getToken,
  onLibraryChange,
}) {
  const { t, language } = useTranslation();
  const [customItems, setCustomItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    type: "Movie",
    poster: "",
    backdrop: "",
    genres: "",
    year: "",
    rating: "",
    duration: "",
    synopsis: "",
    tagline: "",
    cast: "",
    totalSeasons: "1",
    episodesPerSeason: "8",
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Load custom media when modal opens
  useEffect(() => {
    if (isOpen) {
      loadCustomMedia();
      // Reset form state on open (intentional sync setState on modal open)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowForm((prev) => prev ? false : prev);
      resetForm();
    }
  }, [isOpen, loadCustomMedia]);

  async function loadCustomMedia() {
    setIsLoading(true);
    try {
      const data = await getCustomMedia(getToken);
      setCustomItems(data || []);
    } catch (error) {
      console.error("Failed to load custom media:", error);
    } finally {
      setIsLoading(false);
    }
  }

  function resetForm() {
    setFormData({
      title: "",
      type: "Movie",
      poster: "",
      backdrop: "",
      genres: "",
      year: "",
      rating: "",
      duration: "",
      synopsis: "",
      tagline: "",
      cast: "",
      totalSeasons: "1",
      episodesPerSeason: "8",
    });
    setFormErrors({});
  }

  function validateForm() {
    const errors = {};
    if (!formData.title.trim()) {
      errors.title = t("customMedia.form.required");
    }
    if (formData.year && (isNaN(formData.year) || Number(formData.year) < 1888 || Number(formData.year) > 2100)) {
      errors.year = "Invalid year";
    }
    if (formData.rating && (isNaN(formData.rating) || Number(formData.rating) < 0 || Number(formData.rating) > 10)) {
      errors.rating = "Rating must be 0-10";
    }
    if (formData.type === "TV Show") {
      if (!formData.totalSeasons || Number(formData.totalSeasons) < 1) {
        errors.totalSeasons = t("customMedia.form.required");
      }
      if (!formData.episodesPerSeason || Number(formData.episodesPerSeason) < 1) {
        errors.episodesPerSeason = t("customMedia.form.required");
      }
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const data = {
        title: formData.title.trim(),
        type: formData.type,
        poster: formData.poster.trim(),
        backdrop: formData.backdrop.trim(),
        genres: formData.genres
          .split(",")
          .map((g) => g.trim())
          .filter(Boolean),
        year: formData.year ? Number(formData.year) : undefined,
        rating: formData.rating ? Number(formData.rating) : 0,
        duration: formData.duration.trim(),
        synopsis: formData.synopsis.trim(),
        tagline: formData.tagline.trim(),
        cast: formData.cast
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean),
        totalSeasons: formData.type === "TV Show" ? Number(formData.totalSeasons) : 1,
        episodesPerSeason: formData.type === "TV Show" ? Number(formData.episodesPerSeason) : 8,
      };

      const newItem = await createCustomMedia(getToken, data);
      setCustomItems((prev) => [newItem, ...prev]);
      setShowForm(false);
      resetForm();
      onLibraryChange?.();
      alert(t("customMedia.createSuccess"));
    } catch (error) {
      console.error("Failed to create custom media:", error);
      alert(t("customMedia.error"));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id, title) {
    if (!window.confirm(t("customMedia.confirmDelete", { title }))) return;

    setDeletingId(id);
    try {
      await deleteCustomMedia(getToken, id);
      setCustomItems((prev) => prev.filter((item) => item.id !== id));
      onLibraryChange?.();
      alert(t("customMedia.deleteSuccess"));
    } catch (error) {
      console.error("Failed to delete custom media:", error);
      alert(t("customMedia.error"));
    } finally {
      setDeletingId(null);
    }
  }

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: null }));
    }
  }

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("customMedia.title")}
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-4xl flex-col border-l border-white/10 bg-charcoal p-6 shadow-2xl overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accentSoft">
              {t("customMedia.myItems")}
            </p>
            <h2 className="mt-0.5 text-xl font-extrabold text-white">
              {t("customMedia.title")} ({customItems.length})
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="rounded-xl bg-accent px-4 py-2 text-sm font-bold text-white transition hover:bg-rose-500"
            >
              + {t("customMedia.add")}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t("watchlist.close")}
              className="rounded-xl border border-white/10 bg-elevated px-3 py-1.5 text-sm font-bold text-slate-300 transition hover:text-white"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Form or List */}
        {showForm ? (
          <form onSubmit={handleSubmit} className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="title" className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("customMedia.form.title")} *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className={`w-full rounded-xl border px-3 py-2 text-sm bg-elevated text-white focus:border-accent focus:outline-none ${
                    formErrors.title ? "border-rose-400" : "border-white/10"
                  }`}
                  placeholder={t("customMedia.form.title")}
                  required
                />
                {formErrors.title && (
                  <p className="mt-1 text-xs text-rose-400">{formErrors.title}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("customMedia.form.type")} *
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-white/10 bg-elevated px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                >
                  <option value="Movie">{t("customMedia.type.movie")}</option>
                  <option value="TV Show">{t("customMedia.type.series")}</option>
                </select>
              </div>

              <div>
                <label htmlFor="poster" className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("customMedia.form.poster")}
                </label>
                <input
                  type="url"
                  id="poster"
                  name="poster"
                  value={formData.poster}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-white/10 bg-elevated px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                  placeholder="https://example.com/poster.jpg"
                />
              </div>

              <div>
                <label htmlFor="backdrop" className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("customMedia.form.backdrop")}
                </label>
                <input
                  type="url"
                  id="backdrop"
                  name="backdrop"
                  value={formData.backdrop}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-white/10 bg-elevated px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                  placeholder="https://example.com/backdrop.jpg"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="genres" className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("customMedia.form.genres")}
                </label>
                <input
                  type="text"
                  id="genres"
                  name="genres"
                  value={formData.genres}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-white/10 bg-elevated px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                  placeholder="Sci-Fi, Action, Adventure"
                />
              </div>

              <div>
                <label htmlFor="year" className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("customMedia.form.year")}
                </label>
                <input
                  type="number"
                  id="year"
                  name="year"
                  value={formData.year}
                  onChange={handleInputChange}
                  min="1888"
                  max="2100"
                  className={`w-full rounded-xl border px-3 py-2 text-sm bg-elevated text-white focus:border-accent focus:outline-none ${
                    formErrors.year ? "border-rose-400" : "border-white/10"
                  }`}
                />
                {formErrors.year && (
                  <p className="mt-1 text-xs text-rose-400">{formErrors.year}</p>
                )}
              </div>

              <div>
                <label htmlFor="rating" className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("customMedia.form.rating")}
                </label>
                <input
                  type="number"
                  id="rating"
                  name="rating"
                  value={formData.rating}
                  onChange={handleInputChange}
                  min="0"
                  max="10"
                  step="0.1"
                  className={`w-full rounded-xl border px-3 py-2 text-sm bg-elevated text-white focus:border-accent focus:outline-none ${
                    formErrors.rating ? "border-rose-400" : "border-white/10"
                  }`}
                />
                {formErrors.rating && (
                  <p className="mt-1 text-xs text-rose-400">{formErrors.rating}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="duration" className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("customMedia.form.duration")}
                </label>
                <input
                  type="text"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-white/10 bg-elevated px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                  placeholder="2h 30m"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="synopsis" className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("customMedia.form.synopsis")}
                </label>
                <textarea
                  id="synopsis"
                  name="synopsis"
                  value={formData.synopsis}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full rounded-xl border border-white/10 bg-elevated px-3 py-2 text-sm text-white focus:border-accent focus:outline-none resize-none"
                  placeholder={t("customMedia.form.synopsis")}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="tagline" className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("customMedia.form.tagline")}
                </label>
                <input
                  type="text"
                  id="tagline"
                  name="tagline"
                  value={formData.tagline}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-white/10 bg-elevated px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                  placeholder="A memorable tagline..."
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="cast" className="block text-xs font-semibold text-slate-300 mb-1">
                  {t("customMedia.form.cast")}
                </label>
                <input
                  type="text"
                  id="cast"
                  name="cast"
                  value={formData.cast}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-white/10 bg-elevated px-3 py-2 text-sm text-white focus:border-accent focus:outline-none"
                  placeholder="Actor 1, Actor 2, Actor 3"
                />
              </div>

              {formData.type === "TV Show" && (
                <>
                  <div>
                    <label htmlFor="totalSeasons" className="block text-xs font-semibold text-slate-300 mb-1">
                      {t("customMedia.form.totalSeasons")} *
                    </label>
                    <input
                      type="number"
                      id="totalSeasons"
                      name="totalSeasons"
                      value={formData.totalSeasons}
                      onChange={handleInputChange}
                      min="1"
                      max="100"
                      className={`w-full rounded-xl border px-3 py-2 text-sm bg-elevated text-white focus:border-accent focus:outline-none ${
                        formErrors.totalSeasons ? "border-rose-400" : "border-white/10"
                      }`}
                      required
                    />
                    {formErrors.totalSeasons && (
                      <p className="mt-1 text-xs text-rose-400">{formErrors.totalSeasons}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="episodesPerSeason" className="block text-xs font-semibold text-slate-300 mb-1">
                      {t("customMedia.form.episodesPerSeason")} *
                    </label>
                    <input
                      type="number"
                      id="episodesPerSeason"
                      name="episodesPerSeason"
                      value={formData.episodesPerSeason}
                      onChange={handleInputChange}
                      min="1"
                      max="100"
                      className={`w-full rounded-xl border px-3 py-2 text-sm bg-elevated text-white focus:border-accent focus:outline-none ${
                        formErrors.episodesPerSeason ? "border-rose-400" : "border-white/10"
                      }`}
                      required
                    />
                    {formErrors.episodesPerSeason && (
                      <p className="mt-1 text-xs text-rose-400">{formErrors.episodesPerSeason}</p>
                    )}
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-white/10 pt-4 mt-2">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
                className="rounded-xl border border-white/10 bg-elevated px-4 py-2 text-sm font-semibold text-slate-300 transition hover:text-white"
              >
                {t("modal.close")}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-accent px-4 py-2 text-sm font-bold text-white transition hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? "..." : t("customMedia.add")}
              </button>
            </div>
          </form>
        ) : (
          <div className="flex-1 space-y-3 overflow-y-auto pr-2">
            {isLoading ? (
              <div className="flex items-center justify-center h-40">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-accent border-t-transparent" />
              </div>
            ) : customItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 bg-elevated/50 p-8 text-center">
                <p className="text-sm font-bold text-white">{t("customMedia.empty")}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {t("customMedia.emptyDetail")}
                </p>
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="mt-4 rounded-xl bg-accent px-4 py-2 text-xs font-bold text-white transition hover:bg-rose-500"
                >
                  + {t("customMedia.add")}
                </button>
              </div>
            ) : (
              customItems.map((item) => (
                <CustomMediaItemCard
                  key={item.id}
                  item={item}
                  onDelete={handleDelete}
                  deleting={deletingId === item.id}
                />
              ))
            )}
          </div>
        )}

        {/* Footer */}
        <div className="border-t border-white/10 pt-4 mt-4">
          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white transition hover:bg-rose-500"
          >
            {t("watchlist.done")}
          </button>
        </div>
      </aside>
    </div>
  );
}

function CustomMediaItemCard({ item, onDelete, deleting }) {
  const { t } = useTranslation();
  const typeLabel = item.type === "Movie" ? t("catalog.typeMovie") : t("catalog.typeSeries");
  const posterSrc = item.poster || item.backdrop;

  return (
    <div className="flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-elevated p-3.5">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="rounded-md bg-accent/20 px-2.5 py-0.5 text-[11px] font-bold text-rose-300">
            {typeLabel}
          </span>
          <span className="text-[11px] text-slate-400">•</span>
          <span className="text-[11px] text-slate-400">★ {item.rating || 0}</span>
          <span className="text-[11px] text-slate-400">•</span>
          <span className="text-[11px] text-slate-400">{item.year || ""}</span>
          <span className="rounded-full border border-white/15 bg-charcoal px-2 py-0.5 text-[10px] font-medium text-slate-200">
            {t("customMedia.form.type")}: {item.type}
          </span>
        </div>
        <h3 className="mt-1 truncate text-sm font-bold text-white">{item.title}</h3>
        {item.synopsis && (
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-300">
            {item.synopsis}
          </p>
        )}
        {item.genres?.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {item.genres.slice(0, 4).map((genre) => (
              <span
                key={genre}
                className="rounded-md bg-elevated px-2 py-0.5 text-[11px] font-medium text-slate-300"
              >
                {genre}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 flex-shrink-0">
        <button
          type="button"
          onClick={() => onDelete(item.id, item.title)}
          disabled={deleting}
          aria-label={t("customMedia.delete", { title: item.title })}
          className="rounded-lg border border-rose-400/40 bg-rose-500/20 px-2.5 py-1.5 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/30 disabled:opacity-50"
        >
          {deleting ? "..." : t("customMedia.delete")}
        </button>
      </div>
    </div>
  );
}

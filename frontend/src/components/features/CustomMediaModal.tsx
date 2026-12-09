"use client";

// 1. САНГУУД БА ТӨРЛҮҮД
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "@/context";
import {
  Button,
  Input,
  Select,
  Textarea,
  Modal,
  ModalFooter,
} from "@/components/ui";
import {
  createCustomMedia,
  deleteCustomMedia,
  getCustomMedia,
} from "@/services/libraryApi";
import type { CustomMediaItem } from "@/types";

interface CustomMediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  getToken: () => Promise<string | null>;
  onLibraryChange: () => void;
}

const INITIAL_FORM_DATA = {
  title: "",
  type: "Movie" as "Movie" | "TV Show",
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
};

// API хариунаас массив найдвартай ялгаж авах туслах функц
function extractMediaArray(raw: unknown): CustomMediaItem[] {
  if (Array.isArray(raw)) return raw;
  if (raw && typeof raw === "object") {
    const obj = raw as Record<string, unknown>;
    if (Array.isArray(obj.items)) return obj.items as CustomMediaItem[];
    if (Array.isArray(obj.data)) return obj.data as CustomMediaItem[];
  }
  return [];
}

// 2. ҮНДСЭН КОМПОНЕНТ
export function CustomMediaModal({
  isOpen,
  onClose,
  getToken,
  onLibraryChange,
}: CustomMediaModalProps) {
  const { t } = useTranslation();

  // State-үүд
  const [customItems, setCustomItems] = useState<CustomMediaItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // getToken-ийн хамгийн сүүлийн хувилбарыг ref дээр хадгалж loop-оос сэргийлнэ
  const getTokenRef = useRef(getToken);
  useEffect(() => {
    getTokenRef.current = getToken;
  }, [getToken]);

  const resetForm = useCallback(() => {
    setFormData(INITIAL_FORM_DATA);
    setFormErrors({});
  }, []);

  // Backend-ээс хэрэглэгчийн custom media жагсаалтыг татах
  const loadCustomMedia = useCallback(async () => {
    setIsLoading(true);
    try {
      const rawData = await getCustomMedia(() => getTokenRef.current());
      setCustomItems(extractMediaArray(rawData));
    } catch (error) {
      console.error("Failed to load custom media:", error);
      setCustomItems([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Цонх нээгдэх үед жагсаалтыг татаж, формыг цэвэрлэнэ
  useEffect(() => {
    if (!isOpen) return;

    loadCustomMedia();
    setShowForm(false);
    resetForm();
  }, [isOpen, loadCustomMedia, resetForm]);

  // Формын талбаруудыг шалгах
  function validateForm() {
    const errors: Record<string, string> = {};

    if (!formData.title.trim()) {
      errors.title = t("customMedia.form.required");
    }

    if (
      formData.year &&
      (isNaN(Number(formData.year)) ||
        Number(formData.year) < 1888 ||
        Number(formData.year) > 2100)
    ) {
      errors.year = t("customMedia.form.required");
    }

    if (
      formData.rating &&
      (isNaN(Number(formData.rating)) ||
        Number(formData.rating) < 0 ||
        Number(formData.rating) > 10)
    ) {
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

  // Шинэ кино / цуврал нэмэх
  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const payload = {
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
        totalSeasons:
          formData.type === "TV Show" ? Number(formData.totalSeasons) : 1,
        episodesPerSeason:
          formData.type === "TV Show" ? Number(formData.episodesPerSeason) : 8,
      };

      const created = await createCustomMedia(
        () => getTokenRef.current(),
        payload,
      );
      const createdItem =
        created && typeof created === "object" && "id" in created
          ? (created as CustomMediaItem)
          : null;

      if (createdItem) {
        setCustomItems((prev) => [
          createdItem,
          ...(Array.isArray(prev) ? prev : []),
        ]);
      } else {
        await loadCustomMedia();
      }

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

  // Бүтээл устгах
  async function handleDelete(id: string, title: string) {
    if (!window.confirm(t("customMedia.confirmDelete", { title }))) return;

    setDeletingId(id);
    try {
      await deleteCustomMedia(() => getTokenRef.current(), id);
      setCustomItems((prev) =>
        (Array.isArray(prev) ? prev : []).filter((item) => item.id !== id),
      );
      onLibraryChange?.();
      alert(t("customMedia.deleteSuccess"));
    } catch (error) {
      console.error("Failed to delete custom media:", error);
      alert(t("customMedia.error"));
    } finally {
      setDeletingId(null);
    }
  }

  // Оролтын талбар өөрчлөгдөх үед
  function handleInputChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  const safeItems = Array.isArray(customItems) ? customItems : [];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("customMedia.title")}
      size="xl"
      closeOnOverlayClick={true}>
      {showForm ? (
        /* БҮТЭЭЛ НЭМЭХ ФОРМ */
        <form
          onSubmit={handleSubmit}
          className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="title"
              name="title"
              label={`${t("customMedia.form.title")} *`}
              value={formData.title}
              onChange={handleInputChange}
              placeholder={t("customMedia.form.title")}
              error={formErrors.title}
              required
            />

            <Select
              id="type"
              name="type"
              label={`${t("customMedia.form.type")} *`}
              value={formData.type}
              onChange={handleInputChange}
              error={formErrors.type}>
              <option value="Movie">{t("customMedia.type.movie")}</option>
              <option value="TV Show">{t("customMedia.type.series")}</option>
            </Select>

            <Input
              id="poster"
              name="poster"
              label={t("customMedia.form.poster")}
              value={formData.poster}
              onChange={handleInputChange}
              placeholder="https://example.com/poster.jpg"
              type="url"
            />

            <Input
              id="backdrop"
              name="backdrop"
              label={t("customMedia.form.backdrop")}
              value={formData.backdrop}
              onChange={handleInputChange}
              placeholder="https://example.com/backdrop.jpg"
              type="url"
            />

            <div className="sm:col-span-2">
              <Input
                id="genres"
                name="genres"
                label={t("customMedia.form.genres")}
                value={formData.genres}
                onChange={handleInputChange}
                placeholder="Sci-Fi, Action, Adventure"
              />
            </div>

            <Input
              id="year"
              name="year"
              label={t("customMedia.form.year")}
              value={formData.year}
              onChange={handleInputChange}
              type="number"
              min="1888"
              max="2100"
              error={formErrors.year}
            />

            <Input
              id="rating"
              name="rating"
              label={t("customMedia.form.rating")}
              value={formData.rating}
              onChange={handleInputChange}
              type="number"
              min="0"
              max="10"
              step="0.1"
              error={formErrors.rating}
            />

            <div className="sm:col-span-2">
              <Input
                id="duration"
                name="duration"
                label={t("customMedia.form.duration")}
                value={formData.duration}
                onChange={handleInputChange}
                placeholder="2h 30m"
              />
            </div>

            <div className="sm:col-span-2">
              <Textarea
                id="synopsis"
                name="synopsis"
                label={t("customMedia.form.synopsis")}
                value={formData.synopsis}
                onChange={handleInputChange}
                rows={3}
                placeholder={t("customMedia.form.synopsis")}
              />
            </div>

            <div className="sm:col-span-2">
              <Input
                id="tagline"
                name="tagline"
                label={t("customMedia.form.tagline")}
                value={formData.tagline}
                onChange={handleInputChange}
                placeholder="A memorable tagline..."
              />
            </div>

            <div className="sm:col-span-2">
              <Input
                id="cast"
                name="cast"
                label={t("customMedia.form.cast")}
                value={formData.cast}
                onChange={handleInputChange}
                placeholder="Actor 1, Actor 2, Actor 3"
              />
            </div>

            {formData.type === "TV Show" && (
              <>
                <Input
                  id="totalSeasons"
                  name="totalSeasons"
                  label={`${t("customMedia.form.totalSeasons")} *`}
                  value={formData.totalSeasons}
                  onChange={handleInputChange}
                  type="number"
                  min="1"
                  max="100"
                  error={formErrors.totalSeasons}
                  required
                />

                <Input
                  id="episodesPerSeason"
                  name="episodesPerSeason"
                  label={`${t("customMedia.form.episodesPerSeason")} *`}
                  value={formData.episodesPerSeason}
                  onChange={handleInputChange}
                  type="number"
                  min="1"
                  max="100"
                  error={formErrors.episodesPerSeason}
                  required
                />
              </>
            )}
          </div>

          <ModalFooter>
            <Button
              variant="secondary"
              type="button"
              onClick={() => {
                setShowForm(false);
                resetForm();
              }}>
              {t("modal.close")}
            </Button>
            <Button
              variant="primary"
              type="submit"
              isLoading={submitting}
              disabled={submitting}>
              {submitting ? "..." : t("customMedia.add")}
            </Button>
          </ModalFooter>
        </form>
      ) : (
        /* БҮТЭЭЛҮҮДИЙН ЖАГСААЛТ */
        <div className="flex-1 space-y-3 overflow-y-auto pr-2">
          {isLoading ? (
            <div className="flex items-center justify-center h-40">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-accent border-t-transparent" />
            </div>
          ) : safeItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-elevated/50 p-8 text-center">
              <p className="text-sm font-bold text-white">
                {t("customMedia.empty")}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {t("customMedia.emptyDetail")}
              </p>
              <Button
                variant="primary"
                size="sm"
                className="mt-4"
                onClick={() => setShowForm(true)}>
                + {t("customMedia.add")}
              </Button>
            </div>
          ) : (
            safeItems.map((item) => (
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

      <ModalFooter>
        <Button
          variant="primary"
          size="sm"
          className="ml-auto"
          onClick={onClose}>
          {t("watchlist.done")}
        </Button>
      </ModalFooter>
    </Modal>
  );
}

// 3. ЖАГСААЛТЫН НЭГ БҮТЭЭЛИЙН КАРТ
function CustomMediaItemCard({
  item,
  onDelete,
  deleting,
}: {
  item: CustomMediaItem;
  onDelete: (id: string, title: string) => void;
  deleting: boolean;
}) {
  const { t } = useTranslation();
  const typeLabel =
    item.type === "Movie" ? t("catalog.typeMovie") : t("catalog.typeSeries");
  const genres = Array.isArray(item.genres) ? item.genres : [];

  return (
    <div className="flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-elevated p-3.5">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="rounded-md bg-accent/20 px-2.5 py-0.5 text-[11px] font-bold text-rose-300">
            {typeLabel}
          </span>
          <span className="text-[11px] text-slate-400">•</span>
          <span className="text-[11px] text-slate-400">
            ★ {item.rating || 0}
          </span>
          <span className="text-[11px] text-slate-400">•</span>
          <span className="text-[11px] text-slate-400">{item.year || ""}</span>
          <span className="rounded-full border border-white/15 bg-charcoal px-2 py-0.5 text-[10px] font-medium text-slate-200">
            {t("customMedia.form.type")}: {item.type}
          </span>
        </div>

        <h3 className="mt-1 truncate text-sm font-bold text-white">
          {item.title}
        </h3>

        {item.synopsis && (
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-300">
            {item.synopsis}
          </p>
        )}

        {genres.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {genres.slice(0, 4).map((genre) => (
              <span
                key={genre}
                className="rounded-md bg-elevated px-2 py-0.5 text-[11px] font-medium text-slate-300">
                {genre}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 flex-shrink-0">
        <Button
          variant="danger"
          size="sm"
          onClick={() => onDelete(item.id, item.title)}
          disabled={deleting}
          aria-label={t("customMedia.delete", { title: item.title })}>
          {deleting ? "..." : t("customMedia.delete")}
        </Button>
      </div>
    </div>
  );
}
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import type { Language, Theme } from "@/types";

/**
 * LanguageContext - Хэл болон загварын төлөв удирдах Context
 *
 * Энэ Context:
 * - Хэл (Монгол/Англи) солих
 * - Загвар (Dark/Light) солих
 * - LocalStorage-оос унших/хадгалах
 * - HTML атрибутуудыг шинэчлэх
 */

// === ОРОН НУУТЫН ОРЧИЛГАЛУУД ===
// Монгол болон Англи хэлний бүх текстүүд энд байрлана.
// key = орчуулгын түлхүүр, value = орчуулга
const translations = {
  mn: {
    "auth.signedIn": "Нэвтэрсэн хэрэглэгч:",
    "auth.signedOut": "Нэвтэрч орсноор жагсаалт болон үзэлтийн явцаа хадгална.",
    "auth.account": "Аккаунт",
    "auth.signIn": "Нэвтрэх",
    "auth.signUp": "Бүртгүүлэх",
    "api.syncing": "Санах ойтой холбож байна…",
    "api.error": "Сервертэй синк хийгдсэнгүй; энэ төхөөрөмжид хадгаллаа.",
    "api.retry": "Дахин оролдох",
    "nav.aria": "Үндсэн ангилал",
    "nav.all": "Бүгд",
    "nav.movie": "Кино",
    "nav.series": "Цуврал",
    "nav.continue": "Үргэлжлүүлэх",
    "nav.episodes": "Ангийн явц",
    "nav.search": "Нэр, жанр, жүжигчин хайх...",
    "nav.searchLabel": "Бүтээл хайх",
    "nav.clearSearch": "Хайлт цэвэрлэх",
    "nav.watchlist": "Миний жагсаалт",
    "nav.switchToEnglish": "Англи хэл рүү шилжих",
    "nav.switchToMongolian": "Монгол хэл рүү шилжих",
    "nav.switchToLight": "Цайвар загвар руу шилжих",
    "nav.switchToDark": "Бараан загвар руу шилжих",
    "hero.aria": "Онцлох бүтээл",
    "hero.play": "Трейлер ба үзэх",
    "hero.details": "Дэлгэрэнгүй",
    "hero.saved": "✓ Жагсаалтад байна",
    "hero.add": "+ Жагсаалтад нэмэх",
    "continue.eyebrow": "ҮРГЭЛЖЛҮҮЛЭН ҮЗЭХ",
    "continue.heading": "Үзэж байгаа бүтээлүүд",
    "continue.description": "Явцаа шинэчлэх эсвэл үргэлжлүүлэн үзээрэй.",
    "continue.empty": "Одоогоор үзэж эхэлсэн бүтээл алга. Каталогоос бүтээл сонгон үзэж эхлээрэй.",
    "continue.movie": "Кино",
    "continue.series": "Цуврал",
    "continue.clear": "Цэвэрлэх",
    "continue.resume": "Үргэлжлүүлэх",
    "catalog.eyebrow": "CINEMORA САН",
    "catalog.heading": "Кино ба цувралын сан",
    "catalog.count": "Нийт {total} бүтээлээс {shown} нь харагдаж байна.",
    "catalog.sort": "Эрэмбэлэх:",
    "catalog.sortRating": "Өндөр үнэлгээтэй",
    "catalog.sortYear": "Шинээр нь",
    "catalog.sortTitle": "Нэрээр (А–Я)",
    "catalog.clearFilters": "Шүүлтүүр цэвэрлэх",
    "catalog.type": "Төрөл:",
    "catalog.genre": "Жанр:",
    "catalog.allTypes": "Бүх төрөл",
    "catalog.allGenres": "Бүх жанр",
    "catalog.noResults": "Тохирох бүтээл олдсонгүй",
    "catalog.noResultsDetail": "“{query}” эсвэл сонгосон шүүлтүүрт тохирох бүтээл алга.",
    "catalog.showAll": "Бүх бүтээлийг харах",
    "catalog.watched": "{progress}% үзсэн",
    "catalog.new": "Шинэ",
    "catalog.watch": "Үзэж эхлэх",
    "catalog.trailer": "Трейлер",
    "catalog.remove": "Жагсаалтаас хасах",
    "catalog.add": "Жагсаалтад нэмэх",
    "catalog.typeMovie": "Кино",
    "catalog.typeSeries": "Цуврал",
    "episodes.eyebrow": "ЦУВРАЛЫН ЯВЦ",
    "episodes.heading": "Улирал ба ангийн явц",
    "episodes.description": "Улирал, анги солиход үзэлтийн явц автоматаар шинэчлэгдэнэ.",
    "episodes.seasons": "{count} улирал • Нэг улиралд {episodes} анги",
    "episodes.count": "{done}/{total} анги ({percent}%)",
    "episodes.seasonLabel": "Улирал сонгох",
    "episodes.episodeLabel": "Анги сонгох",
    "episodes.season": "Улирал",
    "episodes.episode": "Анги",
    "episodes.nextHint": "Дараагийн ангийг үзсэнээр тэмдэглэх:",
    "episodes.next": "+ Дараагийн анги",
    "watchlist.aria": "Миний жагсаалт",
    "watchlist.eyebrow": "ХАДГАЛСАН БҮТЭЭЛ",
    "watchlist.close": "Жагсаалт хаах",
    "watchlist.empty": "Жагсаалт хоосон байна",
    "watchlist.emptyDetail": "Дуртай бүтээл дээрх + товчийг дарж энд хадгалаарай.",
    "watchlist.clear": "Бүгдийг цэвэрлэх",
    "watchlist.done": "Болсон",
    "watchlist.watch": "Үзэх",
    "watchlist.remove": "Хасах",
    "watchlist.removeItem": "{title}-г жагсаалтаас хасах",
    "modal.close": "Хаах",
    "modal.back": "Танилцуулга руу буцах",
    "modal.genre": "Жанр",
    "modal.cast": "Гол дүрүүд",
    "modal.progress": "Миний үзэлтийн явц",
    "modal.progressLabel": "Үзэлтийн явц тохируулах",
    "modal.saved": "✓ Жагсаалтад хадгалсан",
    "modal.add": "+ Жагсаалтад нэмэх",
    "modal.playTrailer": "Трейлер тоглуулах",
    "modal.trailerTitle": "Трейлер",
    "modal.movie": "Кино",
    "modal.series": "Цуврал",
    "footer.tagline": "Кино ба цувралын каталог",
    "footer.storage": "Жагсаалт болон үзэлтийн явц таны төхөөрөмжид хадгалагдана.",
    "type.all": "Бүгд",
    "type.movie": "Кино",
    "type.series": "Цуврал",
    "genre.all": "Бүгд",
    "genre.sci-fi": "Шинжлэх ухааны зөгнөлт",
    "genre.thriller": "Триллер",
    "genre.action": "Адал явдалт",
    "genre.drama": "Драм",
    "genre.mystery": "Нууцлаг",
    "genre.crime": "Гэмт хэрэг",
    "genre.adventure": "Адал явдал",
    "genre.comedy": "Инээдмийн",
    "genre.animation": "Анимэйшн",
    "language.label": "Хэл",
    // Custom Media
    "customMedia.title": "Олон нийтийн бүтээл нэмэх",
    "customMedia.add": "Бүтээл нэмэх",
    "customMedia.edit": "Засах",
    "customMedia.delete": "Устгах",
    "customMedia.confirmDelete": "{title} бүтээлийг устгах уу? Энэ үйлдэл нь буцааж болохгүй.",
    "customMedia.deleteSuccess": "Бүтээл амжилттай устгагдлаа.",
    "customMedia.createSuccess": "Бүтээл амжилттай нэмэгдлээ.",
    "customMedia.error": "Алдаа гарлаа. Дахин оролдоно уу.",
    "customMedia.form.title": "Нэр",
    "customMedia.form.type": "Төрөл",
    "customMedia.form.poster": "Постер URL",
    "customMedia.form.backdrop": "Фон зураг URL",
    "customMedia.form.genres": "Жанрууд (коммаар тусгаарлан)",
    "customMedia.form.year": "Он",
    "customMedia.form.rating": "Үнэлгээ (0-10)",
    "customMedia.form.duration": "Үргэлжлэх хугацаа (жишээ: 2h 30m)",
    "customMedia.form.synopsis": "Товч танилцуулга",
    "customMedia.form.tagline": "Слоган / Тэмдэглэгээ",
    "customMedia.form.cast": "Жүжигчид (коммаар тусгаарлан)",
    "customMedia.form.totalSeasons": "Улиралын тоо",
    "customMedia.form.episodesPerSeason": "Улиралд ангийн тоо",
    "customMedia.form.required": "Энэ талбар заавал бөглөнө үү",
    "customMedia.type.movie": "Кино",
    "customMedia.type.series": "Цуврал",
    "customMedia.myItems": "Миний нэмж байгаа бүтээлүүд",
    "customMedia.empty": "Та хэзээ ч бүтээл нэмээгүй байна.",
    "customMedia.emptyDetail": "Нэмэх товчийг дарж шинэ кино эсвэл цуврал үүсгээрэй.",
  },
  en: {
    "auth.signedIn": "Signed in as",
    "auth.signedOut": "Sign in to keep your watchlist and progress saved.",
    "auth.account": "Account",
    "auth.signIn": "Sign in",
    "auth.signUp": "Create account",
    "api.syncing": "Syncing your library…",
    "api.error": "Library sync failed; changes remain on this device.",
    "api.retry": "Retry",
    "nav.aria": "Main categories",
    "nav.all": "All",
    "nav.movie": "Movies",
    "nav.series": "Series",
    "nav.continue": "Continue watching",
    "nav.episodes": "Episode tracker",
    "nav.search": "Search titles, genres, cast...",
    "nav.searchLabel": "Search titles",
    "nav.clearSearch": "Clear search",
    "nav.watchlist": "My watchlist",
    "nav.switchToEnglish": "Switch to English",
    "nav.switchToMongolian": "Switch to Mongolian",
    "nav.switchToLight": "Switch to light mode",
    "nav.switchToDark": "Switch to dark mode",
    "hero.aria": "Featured title",
    "hero.play": "Watch trailer",
    "hero.details": "Details",
    "hero.saved": "✓ In watchlist",
    "hero.add": "+ Add to watchlist",
    "continue.eyebrow": "PICK UP WHERE YOU LEFT OFF",
    "continue.heading": "Continue watching",
    "continue.description": "Update your progress or pick up where you left off.",
    "continue.empty": "Nothing in progress yet. Choose a title from the catalog to get started.",
    "continue.movie": "Movie",
    "continue.series": "Series",
    "continue.clear": "Reset",
    "continue.resume": "Continue",
    "catalog.eyebrow": "THE CINEMORA COLLECTION",
    "catalog.heading": "Movies & series",
    "catalog.count": "Showing {shown} of {total} titles.",
    "catalog.sort": "Sort by:",
    "catalog.sortRating": "Top rated",
    "catalog.sortYear": "Newest",
    "catalog.sortTitle": "Title (A–Z)",
    "catalog.clearFilters": "Clear filters",
    "catalog.type": "TYPE:",
    "catalog.genre": "GENRE:",
    "catalog.allTypes": "All types",
    "catalog.allGenres": "All genres",
    "catalog.noResults": "No titles found",
    "catalog.noResultsDetail": "No titles match “{query}” or the selected filters.",
    "catalog.showAll": "Show all titles",
    "catalog.watched": "{progress}% watched",
    "catalog.new": "Not started",
    "catalog.watch": "Start watching",
    "catalog.trailer": "Trailer",
    "catalog.remove": "Remove from watchlist",
    "catalog.add": "Add to watchlist",
    "catalog.typeMovie": "Movie",
    "catalog.typeSeries": "Series",
    "episodes.eyebrow": "SERIES PROGRESS",
    "episodes.heading": "Season & episode progress",
    "episodes.description": "Your watch progress updates automatically when you change episodes.",
    "episodes.seasons": "{count} seasons • {episodes} episodes per season",
    "episodes.count": "{done}/{total} episodes ({percent}%)",
    "episodes.seasonLabel": "Choose season",
    "episodes.episodeLabel": "Choose episode",
    "episodes.season": "Season",
    "episodes.episode": "Episode",
    "episodes.nextHint": "Mark the next episode as watched:",
    "episodes.next": "+ Next episode",
    "watchlist.aria": "My watchlist",
    "watchlist.eyebrow": "YOUR SAVED TITLES",
    "watchlist.close": "Close watchlist",
    "watchlist.empty": "Your watchlist is empty",
    "watchlist.emptyDetail": "Select the + button on any title to save it here.",
    "watchlist.clear": "Clear all",
    "watchlist.done": "Done",
    "watchlist.watch": "Watch",
    "watchlist.remove": "Remove",
    "watchlist.removeItem": "Remove {title} from watchlist",
    "modal.close": "Close",
    "modal.back": "Back to details",
    "modal.genre": "Genres",
    "modal.cast": "Cast",
    "modal.progress": "My watch progress",
    "modal.progressLabel": "Adjust watch progress",
    "modal.saved": "✓ Saved to watchlist",
    "modal.add": "+ Add to watchlist",
    "modal.playTrailer": "Play trailer",
    "modal.trailerTitle": "Trailer",
    "modal.movie": "Movie",
    "modal.series": "Series",
    "footer.tagline": "Movies & series catalog",
    "footer.storage": "Your watchlist and progress are saved on this device.",
    "type.all": "All",
    "type.movie": "Movie",
    "type.series": "Series",
    "genre.all": "All",
    "genre.sci-fi": "Sci-Fi",
    "genre.thriller": "Thriller",
    "genre.action": "Action",
    "genre.drama": "Drama",
    "genre.mystery": "Mystery",
    "genre.crime": "Crime",
    "genre.adventure": "Adventure",
    "genre.comedy": "Comedy",
    "genre.animation": "Animation",
    "language.label": "Language",
    // Custom Media
    "customMedia.title": "Add Custom Movie/Show",
    "customMedia.add": "Add Movie/Show",
    "customMedia.edit": "Edit",
    "customMedia.delete": "Delete",
    "customMedia.confirmDelete": "Delete {title}? This action cannot be undone.",
    "customMedia.deleteSuccess": "Item deleted successfully.",
    "customMedia.createSuccess": "Item created successfully.",
    "customMedia.error": "An error occurred. Please try again.",
    "customMedia.form.title": "Title",
    "customMedia.form.type": "Type",
    "customMedia.form.poster": "Poster URL",
    "customMedia.form.backdrop": "Backdrop URL",
    "customMedia.form.genres": "Genres (comma-separated)",
    "customMedia.form.year": "Year",
    "customMedia.form.rating": "Rating (0-10)",
    "customMedia.form.duration": "Duration (e.g., 2h 30m)",
    "customMedia.form.synopsis": "Synopsis",
    "customMedia.form.tagline": "Tagline",
    "customMedia.form.cast": "Cast (comma-separated)",
    "customMedia.form.totalSeasons": "Total Seasons",
    "customMedia.form.episodesPerSeason": "Episodes per Season",
    "customMedia.form.required": "This field is required",
    "customMedia.type.movie": "Movie",
    "customMedia.type.series": "TV Show",
    "customMedia.myItems": "My Custom Items",
    "customMedia.empty": "You haven't added any custom items yet.",
    "customMedia.emptyDetail": "Click the add button to create a new movie or TV show.",
  },
} as const;

const LANGUAGE_KEY = "cinemora_language";
const THEME_KEY = "cinemora_theme";

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  t: (key: string, values?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

interface LanguageProviderProps {
  children: ReactNode;
}

/**
 * LanguageProvider - Хэл болон загварын Provider
 *
 * Үүсгэлтэд LocalStorage-оос хадгалсан тохиргоог уншина.
 * Өөрчлөлт бүхдээ LocalStorage-руу хадгална.
 * HTML элементүүдийн lang, data-theme атрибутуудыг шинэчлэнэ.
 */
export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>("mn");
  const [theme, setTheme] = useState<Theme>("dark");
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);

  // --- LocalStorage-оос анхны тохиргоо унших ---
  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem(LANGUAGE_KEY);
      const savedTheme = window.localStorage.getItem(THEME_KEY);
      if (savedLanguage === "mn" || savedLanguage === "en") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLanguage(savedLanguage);
      }
      if (savedTheme === "light" || savedTheme === "dark") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTheme(savedTheme);
      }
    } catch (error) {
      console.error("Unable to read saved appearance preferences.", error);
    } finally {
      // Preferences loaded after initial read (intentional sync setState on mount)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPreferencesLoaded(true);
    }
  }, []);

  // --- HTML атрибутуудыг шинэчлэх ба LocalStorage-руу хадгалах ---
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    if (!preferencesLoaded) return;

    try {
      window.localStorage.setItem(LANGUAGE_KEY, language);
      window.localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      console.error("Unable to save appearance preferences.", error);
    }
  }, [language, theme, preferencesLoaded]);

  // --- Орчуулга функция ---
  const t = useMemo(
    () =>
      (key: string, values: Record<string, string | number> = {}) => {
        const template = translations[language][key as keyof typeof translations.mn] ?? key;
        return template.replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ""));
      },
    [language]
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      theme,
      setTheme,
      t,
    }),
    [language, theme, t]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

/**
 * useTranslation - Орчуулга авах хуук
 *
 * LanguageProvider дотор байх шаардлагатай.
 * language, theme, setLanguage, setTheme, t функцийг буцаана.
 */
export function useTranslation(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useTranslation must be used within LanguageProvider.");
  }
  return context;
}
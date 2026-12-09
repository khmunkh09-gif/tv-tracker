"use client";

// [ШОШГО - 01]: React ба Clerk болон төслийн модулиудыг импортлох хэсэг
import { useMemo, useRef, useState } from "react";
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
  useAuth,
  useUser,
} from "@clerk/nextjs";
import { MEDIA_ITEMS } from "@/data";
import { localizeMediaItem } from "@/data/mediaTranslations";
import { useTranslation } from "@/context";
import { useLibrary } from "@/hooks/useLibrary";
import { useCustomMedia } from "@/hooks/useCustomMedia";
import type { GenreFilter, MediaItem, TypeFilter } from "@/types";
import {
  ContinueWatching,
  CustomMediaModal,
  DetailTrailerModal,
  EpisodeTracker,
  Footer,
  HeroSpotlight,
  MediaCatalog,
  Navbar,
  WatchlistVault,
} from "@/components";

// [ШОШГО - 02]: Зураггүй үед ашиглах үндсэн зургийн хаяг
const DEFAULT_MEDIA_IMAGE = "https://images.alphacoders.com/135/1354199.jpeg";

// [ШОШГО - 03]: Үндсэн нүүр хуудасны компонент эхлэх хэсэг
export default function CinemoraHomePage() {
  // [ШОШГО - 04]: Хэрэглэгчийн нэвтрэлт, токен болон хэлний тохиргоо авах
  const { user } = useUser();
  const { getToken } = useAuth();
  const getTokenRef = useRef(getToken);
  getTokenRef.current = getToken;
  const { language, t } = useTranslation();

  // [ШОШГО - 05]: Хайлт, төрөл, жанр, эрэмбэлэлт ба Hero баннерын state-үүд
  const [searchQuery, setSearchQuery] = useState("");
  const [activeType, setActiveType] = useState<TypeFilter>("All");
  const [activeGenre, setActiveGenre] = useState<GenreFilter>("All");
  const [sortBy, setSortBy] = useState("rating");
  const [heroIndex, setHeroIndex] = useState(0);

  // [ШОШГО - 06]: Modal цонхнууд нээлттэй/хаалттай эсэхийг хадгалах state-үүд
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);
  const [isCustomMediaOpen, setIsCustomMediaOpen] = useState(false);
  const [modalState, setModalState] = useState<{
    item: MediaItem | null;
    showTrailer: boolean;
  }>({
    item: null,
    showTrailer: false,
  });

  // [ШОШГО - 07]: Library (watchlist, үзсэн явц, анги) болон Custom Media hook-үүд
  const {
    watchlistIds,
    progressMap,
    episodeMap,
    libraryStatus,
    hasLibraryError,
    toggleWatchlist,
    updateProgress,
    clearWatchlist,
    retryLibrary,
    changeEpisode,
    markNextEpisode,
  } = useLibrary({ mediaItems: MEDIA_ITEMS });

  // Hook-оос ирэх утгуудыг undefined байхаас хамгаалах аюулгүй хувилбарууд
  const safeWatchlistIds = useMemo(
    () => (Array.isArray(watchlistIds) ? watchlistIds : []),
    [watchlistIds],
  );
  const safeProgressMap = useMemo(
    () => (progressMap && typeof progressMap === "object" ? progressMap : {}),
    [progressMap],
  );
  const safeEpisodeMap = useMemo(
    () => (episodeMap && typeof episodeMap === "object" ? episodeMap : {}),
    [episodeMap],
  );

  const { customMediaItems, loadCustomMedia } = useCustomMedia();
  const safeCustomMediaItems = useMemo(
    () => (Array.isArray(customMediaItems) ? customMediaItems : []),
    [customMediaItems],
  );

  const handleLibraryChange = () => {
    loadCustomMedia();
  };

  // [ШОШГО - 08]: Хэлэнд тохируулсан жагсаалтууд ба бүх бүтээлийг нэгтгэх хэсэг
  const localizedItems = useMemo(
    () => MEDIA_ITEMS.map((item) => localizeMediaItem(item, language)),
    [language],
  );

  const featuredItems = useMemo(() => {
    const picked = localizedItems.filter((item) => item.featured);
    return picked.length > 0 ? picked : localizedItems.slice(0, 2);
  }, [localizedItems]);

  const allItems = useMemo(() => {
    const customLocalized = safeCustomMediaItems.map((item) => ({
      ...item,
      id: `custom-${item.id}`,
      poster: item.poster || item.backdrop || DEFAULT_MEDIA_IMAGE,
      backdrop: item.backdrop || item.poster || DEFAULT_MEDIA_IMAGE,
      genres: Array.isArray(item.genres) ? item.genres : [],
      featured: false,
      accentGradient: "from-zinc-700/35 via-zinc-900/75 to-obsidian",
      badge: "CUSTOM",
      tagline: item.tagline || "",
      synopsis: item.synopsis || "",
      cast: Array.isArray(item.cast) ? item.cast : [],
      trailerEmbedUrl: "",
      trailerWatchUrl: "https://www.youtube.com",
      duration: item.duration || "",
      defaultProgress: 0,
      defaultEpisode: null,
    }));
    return [...localizedItems, ...customLocalized];
  }, [localizedItems, safeCustomMediaItems]);

  // [ШОШГО - 09]: Зөвхөн TV Show болон Watchlist-д хадгалсан бүтээлүүдийг ялгах
  const tvShows = useMemo(
    () => allItems.filter((item) => item.type === "TV Show"),
    [allItems],
  );

  const savedItems = useMemo(
    () => allItems.filter((item) => safeWatchlistIds.includes(item.id)),
    [allItems, safeWatchlistIds],
  );

  // [ШОШГО - 10]: Хайлт, төрөл, жанраар шүүж эрэмбэлэх логик
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return allItems
      .filter((item) => {
        const matchesType = activeType === "All" || item.type === activeType;
        const genres = Array.isArray(item.genres) ? item.genres : [];
        const cast = Array.isArray(item.cast) ? item.cast : [];
        const matchesGenre =
          activeGenre === "All" || genres.includes(activeGenre);
        const matchesSearch =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.tagline?.toLowerCase().includes(q) ||
          genres.some((g) =>
            `${g} ${t(`genre.${g.toLowerCase().replace(/[^a-z]+/g, "-")}`)}`
              .toLowerCase()
              .includes(q),
          ) ||
          cast.some((c) => c.toLowerCase().includes(q));

        return matchesType && matchesGenre && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "year") return b.year - a.year;
        if (sortBy === "title") {
          return a.title.localeCompare(
            b.title,
            language === "mn" ? "mn" : "en",
          );
        }
        return b.rating - a.rating;
      });
  }, [allItems, searchQuery, activeType, activeGenre, sortBy, language, t]);

  // [ШОШГО - 11]: Modal нээх/хаах, хурдан үзэх болон шүүлтүүр цэвэрлэх функцүүд
  const openModal = (item: MediaItem, showTrailer = false) =>
    setModalState({ item, showTrailer });

  const closeModal = () => setModalState({ item: null, showTrailer: false });

  function handleQuickStartWatch(item: MediaItem) {
    if (!safeProgressMap[item.id]) updateProgress(item.id, 15);
    openModal(item, true);
  }

  function handleResetFilters() {
    setActiveType("All");
    setActiveGenre("All");
    setSortBy("rating");
    setSearchQuery("");
  }

  const activeModalItem = modalState.item
    ? allItems.find((m) => m.id === modalState.item!.id) || modalState.item
    : null;

  // [ШОШГО - 12]: Хуудасны үндсэн UI бүтэц
  return (
    <div className="app-shell min-h-screen bg-bg-dark text-slate-100 transition-colors duration-300">
      {/* [ШОШГО - 13]: Дээд талын нэвтрэх/хэрэглэгчийн мөр */}
      <AuthBar
        user={user}
        libraryStatus={libraryStatus}
        hasLibraryError={hasLibraryError}
        onRetryLibrary={retryLibrary}
      />

      {/* [ШОШГО - 14]: Навигацийн цэс ба хайлтын хэсэг */}
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeType={activeType}
        onTypeChange={setActiveType}
        watchlistCount={safeWatchlistIds.length}
        onOpenWatchlist={() => setIsWatchlistOpen(true)}
        onOpenCustomMedia={() => setIsCustomMediaOpen(true)}
      />

      {/* [ШОШГО - 15]: Гол агуулгын хэсгүүд */}
      <main>
        <HeroSpotlight
          featuredItems={featuredItems}
          activeIndex={heroIndex}
          onSelectIndex={setHeroIndex}
          watchlistIds={safeWatchlistIds}
          onToggleWatchlist={toggleWatchlist}
          onOpenDetail={openModal}
        />

        <MediaCatalog
          items={filteredItems}
          totalCount={allItems.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeType={activeType}
          onTypeChange={setActiveType}
          activeGenre={activeGenre}
          onGenreChange={setActiveGenre}
          sortBy={sortBy}
          onSortChange={setSortBy}
          progressMap={safeProgressMap}
          watchlistIds={safeWatchlistIds}
          onToggleWatchlist={toggleWatchlist}
          onOpenDetail={openModal}
          onQuickStartWatch={handleQuickStartWatch}
          onResetFilters={handleResetFilters}
        />

        <ContinueWatching
          items={MEDIA_ITEMS}
          progressMap={safeProgressMap}
          onUpdateProgress={updateProgress}
          onOpenDetail={openModal}
        />

        <EpisodeTracker
          shows={tvShows}
          episodeMap={safeEpisodeMap}
          onChangeEpisode={changeEpisode}
          onMarkNextEpisode={markNextEpisode}
        />
      </main>

      {/* [ШОШГО - 16]: Доод хөл хэсэг */}
      <Footer />

      {/* [ШОШГО - 17]: Нээгддэг Modal цонхнууд (Watchlist, Detail/Trailer, CustomMedia) */}
      <WatchlistVault
        isOpen={isWatchlistOpen}
        onClose={() => setIsWatchlistOpen(false)}
        savedItems={savedItems}
        onRemoveFromWatchlist={toggleWatchlist}
        onClearWatchlist={clearWatchlist}
        onOpenDetail={openModal}
      />

      <DetailTrailerModal
        key={
          activeModalItem
            ? `${activeModalItem.id}-${modalState.showTrailer}`
            : "closed"
        }
        item={activeModalItem}
        initialShowTrailer={modalState.showTrailer}
        progress={
          activeModalItem ? safeProgressMap[activeModalItem.id] || 0 : 0
        }
        isInWatchlist={
          activeModalItem
            ? safeWatchlistIds.includes(activeModalItem.id)
            : false
        }
        onClose={closeModal}
        onToggleWatchlist={toggleWatchlist}
        onUpdateProgress={updateProgress}
      />

      <CustomMediaModal
        isOpen={isCustomMediaOpen}
        onClose={() => setIsCustomMediaOpen(false)}
        getToken={() => getTokenRef.current()}
        onLibraryChange={handleLibraryChange}
      />
    </div>
  );
}

// [ШОШГО - 18]: AuthBar туслах компонент (Clerk Core 3 <Show> ашигласан хэсэг)
function AuthBar({
  user,
  libraryStatus,
  hasLibraryError,
  onRetryLibrary,
}: {
  user: any;
  libraryStatus: string;
  hasLibraryError: boolean;
  onRetryLibrary: () => void;
}) {
  const { t } = useTranslation();
  const userName =
    user?.fullName ||
    user?.firstName ||
    user?.primaryEmailAddress?.emailAddress ||
    t("auth.account");

  return (
    <div className="border-b border-white/10 bg-surface-dark">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* [ШОШГО - 19]: Зүүн талд нэвтэрсэн эсвэл нэвтрээгүй төлөвийн текст */}
        <p className="text-xs text-slate-300">
          <Show when="signed-in">
            {t("auth.signedIn")}{" "}
            <span className="font-semibold text-white">{userName}</span>
            {libraryStatus === "loading" && (
              <span className="ml-2 text-slate-400" role="status">
                {t("api.syncing")}
              </span>
            )}
            {hasLibraryError && (
              <span
                className="ml-2 inline-flex items-center gap-1.5 text-rose-300"
                role="alert">
                {t("api.error")}
                <button
                  type="button"
                  onClick={onRetryLibrary}
                  className="font-semibold underline underline-offset-2 hover:text-rose-200">
                  {t("api.retry")}
                </button>
              </span>
            )}
          </Show>

          <Show when="signed-out">{t("auth.signedOut")}</Show>
        </p>

        {/* [ШОШГО - 20]: Баруун талд Sign In / Sign Up эсвэл UserButton */}
        <div className="flex items-center gap-2.5">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button
                type="button"
                className="rounded-lg border border-white/10 bg-elevated px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:text-white">
                {t("auth.signIn")}
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button
                type="button"
                className="rounded-lg bg-accent px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-rose-500">
                {t("auth.signUp")}
              </button>
            </SignUpButton>
          </Show>

          <Show when="signed-in">
            <UserButton />
          </Show>
        </div>
      </div>
    </div>
  );
}

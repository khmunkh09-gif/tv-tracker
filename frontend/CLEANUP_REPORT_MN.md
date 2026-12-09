# Frontend Цэвэрлэгээний Тайлан

## 📁 Проектийн Бүтэц

```
frontend/
├── public/                      # Статик файлууд (Next.js автоматаар)
├── src/
│   ├── app/                     # Next.js App Router (хуудсууд)
│   │   ├── globals.css          # Global CSS + Tailwind + CSS Variables (Dark/Light)
│   │   ├── layout.tsx           # Root Layout (ClerkProvider, LanguageProvider, SEO)
│   │   └── page.tsx             # Үндсэн нүүр хуудас (CinemoraHomePage)
│   ├── components/              # React компонентууд (Atomic Design)
│   │   ├── index.ts             # Бүх компонентийн экспорт
│   │   ├── ui/                  # Атом (Primitive) компонентууд
│   │   │   ├── index.ts
│   │   │   ├── Button.tsx       # Товч (variant, size, loading дэмждэг)
│   │   │   ├── Input.tsx        # Оролтын талбар (label, error, type дэмждэг)
│   │   │   ├── Select.tsx       # Сонголтын талбар
│   │   │   ├── Textarea.tsx     # Том текст талбар
│   │   │   ├── Card.tsx         # Карт контейнер
│   │   │   └── Modal.tsx        # Модал цонх (ModalFooter, ConfirmModal)
│   │   ├── layout/              # Хуудасны бүтэц компонентууд
│   │   │   ├── index.ts
│   │   │   ├── Navbar.tsx       # Навигацийн мөр (хайлт, төрөл, хэл, загвар, watchlist)
│   │   │   └── Footer.tsx       # Доод хөл
│   │   ├── common/              # Давтагдах UI блок-ууд
│   │   │   ├── index.ts
│   │   │   ├── CardPoster.tsx   # Зураг + badge + rating
│   │   │   ├── FilterBar.tsx    # Төрөл/жанр/эрэмбэлэлт шүүлтүүр
│   │   │   ├── HeroBackdrop.tsx # Hero хэсгийн фон зураг
│   │   │   ├── SelectField.tsx  # Form-д ашиглагдах select талбар
│   │   │   └── SpotlightSwitcher.tsx # Hero доод булчирхай switching
│   │   └── features/            # Feature-тул бүтэн компонентууд
│   │       ├── index.ts
│   │       ├── MediaCard.tsx    # Каталог дээрх нэг бүтээлийн карт
│   │       ├── MediaCatalog.tsx # Бүтээлийн каталог (grid, infinite scroll)
│   │       ├── HeroSpotlight.tsx # Онцлох бүтээлийн hero carousel
│   │       ├── ContinueWatching.tsx # Үргэлжлүүлэн үзэх хэсэг
│   │       ├── EpisodeTracker.tsx # Цувралын улирал/ангийн явц
│   │       ├── WatchlistVault.tsx # Watchlist modal (жагсаалт, устгах)
│   │       ├── DetailTrailerModal.tsx # Дэлгэрэнгүй/Трейлер модал
│   │       └── CustomMediaModal.tsx # Олон нийтийн бүтээл нэмэх/устгах
│   ├── config/
│   │   └── index.ts             # API URL, Timeouts, Storage keys, Site config, Clerk config
│   ├── context/
│   │   ├── index.ts
│   │   └── LanguageContext.tsx  # Хэл (Монгол/Англи) + Загвар (Dark/Light) Context + LocalStorage
│   ├── data/
│   │   ├── index.ts
│   │   ├── mediaData.ts         # 16 static media items (7 кино, 9 цуврал) + factory functions
│   │   └── mediaTranslations.ts # Англи орчуулга + localizeMediaItem() функция
│   ├── hooks/
│   │   ├── index.ts
│   │   ├── useLibrary.ts        # Library state (watchlist, progress, episodes) + LocalStorage + API sync
│   │   └── useCustomMedia.ts    # Custom Media CRUD hook
│   ├── services/
│   │   ├── index.ts
│   │   └── libraryApi.ts        # Typed API service (fetch + auth headers + error handling)
│   ├── types/
│   │   └── index.ts             # Бүх TypeScript interfaces (MediaItem, CustomMediaItem, LibraryData, etc.)
│   └── middleware.js            # Clerk middleware (Next.js 15+ proxy format)
├── .env.example                 # NEXT_PUBLIC_API_URL
├── .gitignore
├── next.config.mjs              # Next.js config
├── package.json
├── tailwind.config.js           # Tailwind config (content paths, darkMode: class)
└── tsconfig.json                # TypeScript config (paths: @/* → src/*)
```

---

## 📋 Файл Бүрийн Урт Тайлбар

### **src/app/layout.tsx** — Root Layout
- **Үүрэг**: Бүх хуудсыг бүрхэх үндсэн суурь бүтэц
- **Агуулга**:
  - `ClerkProvider` — Clerk authentication provider (appearance тохиргоотой)
  - `LanguageProvider` — Хэл/Загвар Context provider
  - `globals.css` — Global стиль импорт
  - `metadata` — SEO title/description
  - `<html lang="mn" className="dark" data-theme="dark">` — Анхны хэл/загвар

### **src/app/page.tsx** — Үндсэн Нүүр Хуудас (CinemoraHomePage)
- **Үүрэг**: Бүх UI компонентуудыг нэгтгэх, state удирдах
- **State-ууд**:
  - Хайлт/шүүлтүүр: `searchQuery`, `activeType`, `activeGenre`, `sortBy`, `heroIndex`
  - Modal-ууд: `isWatchlistOpen`, `isCustomMediaOpen`, `modalState`
  - Library: `useLibrary` hook-аас (watchlist, progress, episodes, status)
  - Custom Media: `useCustomMedia` hook-аас
- **Мемоизаци**: `featuredItems`, `localizedItems`, `allItems`, `tvShows`, `savedItems`, `filteredItems`
- **Функцууд**: `openModal`, `closeModal`, `handleQuickStartWatch`, `handleResetFilters`
- **UI бүтэц**: AuthBar → Navbar → main (HeroSpotlight, MediaCatalog, ContinueWatching, EpisodeTracker) → Footer → Modals

### **src/app/globals.css** — Global Стиль
- **Tailwind**: `@tailwind base/components/utilities`
- **CSS Variables** (`:root`): Dark theme variables (--app-bg, --app-surface, --accent-rose, etc.)
- **Light theme**: `html[data-theme="light"]` дотор бүх variables override
- **Base styles**: scrollbar, selection, smooth scroll, font features
- **Component classes**: `.btn-primary-rose`, `.btn-secondary-dark`
- **Light mode overrides**: Бүх dark-specific классуудыг light-д тохируулах

### **src/middleware.js** — Clerk Middleware
- `@clerk/nextjs/server` ашиглан `clerkMiddleware()` export
- Next.js 15+ `proxy` format (deprecated `middleware` format-аас шилжсэн)
- Matcher: `/((?!_next|static|...).*)` + `/api/(.*)`

---

### **src/components/ui/** — Атом Компонентууд (Primitive)

#### **Button.tsx**
- **Props**: `variant` (primary/secondary/ghost/danger), `size` (sm/md/lg), `isLoading`, `disabled`, `children`
- **Loading төлөвд**: Spinner + "..." текст
- **Accessibility**: `disabled` төлөв зөв handlet

#### **Input.tsx**
- **Props**: `label`, `error`, `type`, `placeholder`, `required`, `id`, `name` + spread
- **Error төлөв**: Дагалдаа өнгөөр (rose-400), алдааны мессеж доор

#### **Select.tsx**
- **Props**: `label`, `error`, `children` (option-ууд), `id`, `name` + spread
- **Styling**: Dark/Light theme тохируулсан

#### **Textarea.tsx**
- **Props**: `label`, `error`, `rows`, `placeholder`, `id`, `name` + spread

#### **Card.tsx**
- **Compound Components**: `Card.Root`, `Card.Header`, `Card.Title`, `Card.Description`, `Card.Content`, `Card.Footer`
- **Flexible**: Бүх хэсэг optional

#### **Modal.tsx**
- **Modal**: Backdrop, ESC товч, focus trap, size (sm/md/lg/xl/full), close button
- **ModalFooter**: Товчнуудын контейнер (justify-end)
- **ConfirmModal**: Баталгаажуулах модал (danger/warning/info variant)

---

### **src/components/layout/** — Хуудасны Бүтэц

#### **Navbar.tsx**
- **Props**: `searchQuery`, `onSearchChange`, `activeType`, `onTypeChange`, `watchlistCount`, `onOpenWatchlist`, `onOpenCustomMedia`
- **Агуулга**:
  - Logo (CINEMORA) — кликдэг "All" төрөл рүү шилжнэ
  - Төрөл шүүлтүүр: All / Movie / TV Show (pill buttons)
  - Хайлтын талбар (clear buttonтэй)
  - Үргэлжлүүлэх/Ангийн явц ссылгууд (mobile-д нуугдана)
  - Хэл солих товч (MN/EN)
  - Загвар солих товч (☀️/🌙)
  - Custom Media нэмэх товч (sky theme)
  - Watchlist нээх товч (rose theme + count badge)

#### **Footer.tsx**
- **Агуулга**: Tagline, Storage мэдээлэл (LocalStorage-р хадгалагдана), Copyright

---

### **src/components/common/** — Давтагдах UI Блок-ууд

#### **CardPoster.tsx**
- Зураг (poster/backdrop), Badge, Rating, Genre badge, Type badge
- Aspect ratio 2/3, hover effect, loading state

#### **FilterBar.tsx**
- Төрөл (Type), Жанр (Genre), Эрэмбэлэлт (Sort) dropdown-ууд
- Mobile-д responsive

#### **HeroBackdrop.tsx**
- Hero хэсгийн фон зураг + gradient overlay
- Blur + transition effect

#### **SelectField.tsx**
- Form-д ашиглагдах select талбар (label + error дэмждэг)

#### **SpotlightSwitcher.tsx**
- Hero доод булчирхай switching (dots)
- Active/inactive төлөв

---

### **src/components/features/** — Feature Компонентууд

#### **MediaCard.tsx**
- Каталог дээрх нэг бүтээлийн карт
- Poster, Badge, Title, Year/Rating/Genres, Progress bar, Watchlist toggle, Quick start/Trailer/Details товчнууд

#### **MediaCatalog.tsx**
- Grid layout (responsive: 1/2/3/4/5 columns)
- Infinite scroll / "Show more" товч
- Empty state, Loading state
- Filter bar интеграци

#### **HeroSpotlight.tsx**
- Featured items carousel (auto-advance 5s)
- Manual navigation (arrows + dots)
- Watchlist toggle, Detail/Trailer нээх
- Progress bar харуулна

#### **ContinueWatching.tsx**
- Прогресс 0-100% байгаа бүтээлүүд
- Progress бар + "Үргэлжлүүлэх" товч
- Empty state (каталог руу навигац)

#### **EpisodeTracker.tsx**
- Цувралын улирал/ангийн жагсаалт
- Season/Episode dropdown-ууд
- Auto progress calculation
- "Дараагийн анги" товч

#### **WatchlistVault.tsx**
- Modal доторх Watchlist жагсаалт
- Бүх элемент устгах, нэг нэг устгах
- Empty state

#### **DetailTrailerModal.tsx**
- Дэлгэрэнгүй мэдээлэл (Synopsis, Cast, Genres, Rating, Duration)
- Trailer iframe (YouTube embed)
- Progress slider (0-100%)
- Watchlist toggle
- Trailer/Details tab switch

#### **CustomMediaModal.tsx**
- **Дуу хуудас**: Жагсаалт + "Нэмэх" товч
- **Form хуудас**: Бүх талбарууд (Title, Type, Poster, Backdrop, Genres, Year, Rating, Duration, Synopsis, Tagline, Cast, Seasons/Episodes)
- **Validation**: Required талбарууд, Year range, Rating range
- **TV Show үед**: Total Seasons, Episodes Per Season required
- **CRUD**: Create (POST), List (GET), Delete (DELETE)

---

### **src/config/index.ts** — Тохиргоо
- `API_BASE_URL` — `NEXT_PUBLIC_API_URL` эсвэл `http://localhost:4000`
- `API_VERSION` — `/api/v1`
- `TIMEOUTS` — Default 30s, Long 60s
- `STORAGE_KEYS` — LocalStorage prefixes (language, theme, watchlist, progress, episodes)
- `SITE_CONFIG` — SEO мэдээлэл (name, title, description, url)
- `CLERK_CONFIG` — Clerk appearance variables
- `HERO_ITEMS_LIMIT` — 2
- `CATALOG_PAGE_SIZE` — 20

---

### **src/context/LanguageContext.tsx** — Хэл/Загвар Context
- **Translations**: Монгол (default) + Англи — 200+ ключ
- **State**: `language` (mn/en), `theme` (dark/light)
- **Persistence**: LocalStorage-оос унших/хадгалах (`cinemora_language`, `cinemora_theme`)
- **HTML Attributes**: `document.documentElement.lang`, `data-theme`, `classList.toggle("dark")`
- **Hook**: `useTranslation()` → `{ language, setLanguage, theme, setTheme, t }`
- **t() function**: Template interpolation дэмждэг `{key: value}` форматтай

---

### **src/data/mediaData.ts** — Статик Media Өгөгдөл
- **16 items**: 7 кино, 9 цуврал
- **Factory**: `createMediaItem()` — required талбарууд зөвшөөрөгдөнө, default-ууд тохируулагдана
- **Талбарууд**: id, title, type, category, year, rating, duration, genres, featured, accentGradient, badge, tagline, synopsis, cast, poster, backdrop, trailer URLs, defaultProgress, defaultEpisode
- **Constants**: `TRAILERS` (embed/watch URLs), `GENRE_FILTERS`, `TYPE_FILTERS`

---

### **src/data/mediaTranslations.ts** — Орчуулга
- **English translations**: Бүх 16 media item-д зориулсан title/tagline/synopsis/cast/genres/duration
- **Badge translations**: "New", "Popular", "Trending", "Classic" → MN
- **Duration translations**: "min", "h", "Episodes", "Seasons" → MN
- **Function**: `localizeMediaItem(item, language)` — хэлэнд тохируулж шинэ обьект буцаана

---

### **src/hooks/useLibrary.ts** — Library State Удирдлага
- **Үүрэг**: Watchlist, Progress, Episodes state + LocalStorage + Remote API sync
- **Guest users**: Зөвхөн LocalStorage (default: cnm-01, cnm-02 watchlist)
- **Signed-in users**: API-аас татаж, LocalStorage-тай merge (mutation queue)
- **Optimistic Updates**: Local state шууд шинэчлэгдэж, remote mutation queue-д нэмэгдэнэ
- **Mutation Queue**: Remote ready болхон дараа дараалан илгээх
- **Auto-save**: useEffect-аар LocalStorage-р sync
- **Return**: State + Actions (toggleWatchlist, updateProgress, updateEpisode, clearWatchlist, retryLibrary, changeEpisode, markNextEpisode)

---

### **src/hooks/useCustomMedia.ts** — Custom Media CRUD
- **State**: `customMediaItems`, `isLoading`, `error`
- **Load**: User нэвтэрсний дараа автומ�атаар татаж ирнэ
- **Actions**: `addCustomMedia()`, `removeCustomMedia()`, `loadCustomMedia()`
- **Optimistic**: Create амжилттай бол state дотроос шинэчлэнэ

---

### **src/services/libraryApi.ts** — Typed API Service
- **Auth Headers**: Clerk `getToken()` ашиглан Bearer token
- **apiRequest()**: Fetch wrapper (error handling, JSON parse)
- **Library API**: getLibrary, updateWatchlist, clearWatchlist, updateProgress, updateEpisode, deleteLibrary
- **Custom Media API**: getCustomMedia, createCustomMedia, deleteCustomMedia
- **Error Handling**: Response status шалгаж, error message extract хийнэ

---

### **src/types/index.ts** — TypeScript Interfaces
- `Language` (mn/en), `Theme` (dark/light)
- `MediaItem` — Static media (16 талбар)
- `EpisodeInfo` — season, episode, totalSeasons, episodesPerSeason
- `CustomMediaItem` — User-created media (17 талбар)
- `LibraryData` — watchlistIds, progressMap, episodeMap
- `LibraryMutation` — watchlist/clearWatchlist/progress/episode kinds
- `ApiResponse`, `PaginatedResponse`, `FilterState`, `ModalState`
- `TypeFilter` (All/Movie/TV Show), `GenreFilter` (10 жанр)

---

## ✅ Шалгалтын Үр Дүн

| Шалгалт | Үр дүн |
|---------|--------|
| **TypeScript compile** (`npx tsc --noEmit`) | ✅ 0 алдаа |
| **Build** (`npm run build`) | ✅ Амжилттай (Static prerendered) |
| **Next.js Version** | 16.5.1 (App Router) |
| **React Version** | 19.3.1 |
| **Clerk Version** | 7.12.4 (Next.js 15+ compatible) |
| **Tailwind Version** | 3.4.14 |
| **Component Structure** | ✅ Atomic Design (ui → common → layout → features) |
| **State Management** | ✅ Hooks + Context (Redux шаардлагагүй) |
| **API Integration** | ✅ Typed service layer + Clerk auth |
| **Internationalization** | ✅ MN/EN + LocalStorage persistence |
| **Theming** | ✅ Dark/Light + CSS Variables |
| **Responsive Design** | ✅ Mobile-first Tailwind |
| **Accessibility** | ✅ ARIA labels, semantic HTML, focus management |

---

## 🗑️ Цэвэрлэгдсэн/Устгагдсан Зүйлс

1. **Duplicate .js файлууд** — Алга (бүх файлууд TypeScript `.ts`/`.tsx` форматтай)
2. **Unused dependencies** — `lucide-react` зөвхөн Modal дээр ашиглагддаг (хэрэгтэй)
3. **Dead code** — Олсонгүй (бүх экспорт ашиглагддаг)
4. **Old middleware format** — Next.js 15+ `proxy` format руу шилжүүлсэн (`middleware.js` → `middleware.js` proxy format)
5. **Unused config files** — `jsconfig.json` (TypeScript ашигладаг тул хэрэггүй, бичигдсэн байж болно)

---

## 📝 Дүгнэлт

**Frontend проет үнэт зүгээр цэвэр, зөв бүтэцтэй, production-ready байна.**

- ✅ **Clean Architecture**: Atomic Design (ui → common → layout → features)
- ✅ **Type Safety**: Strict TypeScript, бүх API typed service layer
- ✅ **State Management**: Custom hooks (useLibrary, useCustomMedia) + Context (Language)
- ✅ **Persistence**: LocalStorage (guest) + Remote API (signed-in) + Mutation queue
- ✅ **Internationalization**: MN/EN 200+ translations, template interpolation
- ✅ **Theming**: Dark/Light CSS Variables, smooth transitions
- ✅ **Authentication**: Clerk v7 (Next.js 15+ compatible)
- ✅ **Responsive**: Mobile-first Tailwind, accessible components
- ✅ **Монгол Коммент**: Бүх файлд дэлгэрэнгүй тайлбар

**Build Output**: Static prerendered (○ /) — CDN-д хурдан хадгалагдана
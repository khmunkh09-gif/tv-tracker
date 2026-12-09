# tv-backend Цэвэрлэгээний Тайлан

## 📁 Проектийн Бүтэц

```
tv-backend/
├── prisma/
│   ├── schema.prisma          # Prisma ORM схем (PostgreSQL)
│   └── migrations/            # Migration файлууд (git-д хадгалагддаггүй)
├── src/
│   ├── app.ts                 # Express app factory (CORS, Clerk, routes)
│   ├── server.ts              # Entry point (local server + Vercel handler)
│   ├── config/
│   │   ├── database.ts        # PrismaClient singleton + Neon adapter
│   │   ├── env.ts             # Environment variable validation
│   │   └── index.ts           # Config экспорт
│   ├── controllers/
│   │   ├── libraryController.ts     # Library API handlers
│   │   └── customMediaController.ts # Custom Media API handlers
│   ├── middleware/
│   │   ├── auth.ts              # Clerk auth middleware
│   │   ├── errorHandler.ts      # Global error handler
│   │   └── validation.ts        # Zod validation middleware
│   ├── routes/
│   │   ├── index.ts             # Route aggregation
│   │   ├── libraryRoutes.ts     # /api/v1/library routes
│   │   └── customMediaRoutes.ts # /api/v1/custom-media routes
│   ├── services/
│   │   ├── libraryService.ts    # Library business logic + DB
│   │   └── customMediaService.ts # Custom Media business logic + DB
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   └── utils/
│       ├── apiResponse.ts       # Standardized API responses
│       ├── helpers.ts           # Sanitization + serialization
│       └── validation.ts        # Zod validation schemas
├── .env.example                 # Environment variable template
├── .gitignore                   # Git ignore rules
├── package.json                 # Dependencies + scripts
├── tsconfig.json                # TypeScript config
├── vercel.json                  # Vercel deployment config
└── prisma7.config.ts            # Prisma 7 config
```

---

## 📋 Файл Бүрийн Урт Тайлбар

### **prisma/schema.prisma**
**PostgreSQL датабазын бүтэц.** 2 модел агуулна:
- **UserLibrary**: Хэрэглэгчийн жагсаалт (watchlist), үзэлтийн явц (progress), ангийн явц (episodes)
- **CustomMedia**: Хэрэглэгч өөртөө үүсгэсэн кино/цувралын мэдээлэл
- **MediaType enum**: `Movie` | `TV_Show` (Prisma-ийн формат)
- `@@map` ашиглан снейк_кейс нэршилтэй хадгална (user_libraries, custom_media)

### **src/config/database.ts**
**PrismaClient singleton** - Serverless (Vercel) орчинд connection pool дахин үүсгэхгүй.
- `PrismaPg` adapter ашиглан Neon PostgreSQL-тэй холбогддог
- `globalThis` дээр cache хийж hot reload-д дахин үүсгэхгүй
- `connectDatabase()` - DB холболтыг шалгах (queryRaw `SELECT 1`)
- `disconnectDatabase()` - Graceful shutdown үед

### **src/config/env.ts**
**Environment variable validation.**
- Шаардлагатай: `DATABASE_URL`, `CLERK_SECRET_KEY`, `CLERK_PUBLISHABLE_KEY`
- `PORT` (default 4000), `API_ORIGINS` (CORS), `NODE_ENV` тохируулна
- Config обьект буцаана: `getConfig()`

### **src/app.ts**
**Express app factory** - `createApp({allowedOrigins, clerkPublishableKey, clerkSecretKey})` функц.
- CORS: `allowedOrigins` жагсаалтаас шалгана, credentials дэмждэг
- Helmet security headers
- Clerk middleware: token шалгаж `request.auth` хавсаргана
- `/health` endpoint (authгүй)
- `/api/v1` prefix дээр routes холбогдог
- Global error handler + 404 handler

### **src/server.ts**
**Entry point** - Local болон Vercel хоёрд дэмждэг.
- `initializeApp()` - App + DB нэг удаа initialize хийх (cold-start race condition-гүй)
- Local: HTTP server асаана, SIGINT/SIGTERM graceful shutdown
- Vercel: `export default async function handler(req, res)` export хийнэ

### **src/middleware/auth.ts**
**Clerk authentication.**
- `authRequired` - Clerk auth шаарддаг middleware, нэвтрээгүй бол 401 JSON
- `getClerkUserId(request)` - Request-оос userId авах helper

### **src/middleware/errorHandler.ts**
**Global error handler.**
- `notFoundHandler` - 404 route олдоггүй
- `errorHandler` - Бүх алдаануудыг барьж стандарт JSON буцаана:
  - Zod validation error
  - Prisma known errors (P2002 duplicate, P2025 not found)
  - SyntaxError (буруу JSON)
  - Custom status code агуулсан error

### **src/middleware/validation.ts**
**Zod validation middleware factory.**
- `validateRequest(schema)` - body, params, query-г нэгэнд шалгана
- Амжилттай бол `req.body` шинэчлэгдэж, `req.validated` дээр нэмэгдэнэ

### **src/utils/validation.ts**
**Zod schemas бүрэн агуулна:**
- `mediaIdSchema` - alphanumeric + `_ -`, 1-80 тэмдэгт
- `watchlistUpdateSchema` - `{ mediaId, saved: boolean }`
- `progressUpdateSchema` - progress 0-100
- `episodeUpdateSchema` - season/episode 1-1000
- `customMediaCreateSchema` - бүх талбарууд (title, type, poster, genres, year, rating, duration, synopsis, tagline, cast, totalSeasons, episodesPerSeason)
- `customMediaDeleteSchema` - mediaId param

### **src/utils/apiResponse.ts**
**Стандард API response функцууд:**
- `sendSuccess(data, message?, statusCode?)` - 200/201
- `sendError(error, message, statusCode)` - 400
- `sendNoContent()` - 204
- `sendServerError()` - 500
- `sendNotFound()` - 404
- `sendUnauthorized()` - 401
- `sendForbidden()` - 403
- `sendValidationError()` - 400

### **src/utils/helpers.ts**
**Helper + Serializer функцууд:**
- `isValidMediaId()` - Media ID формат шалгах
- `sanitizeInput()` - String trim + length limit
- `sanitizeArray()` - Array цэвэрлэх (empty, length limit)
- `jsonToPlainObject()` - Prisma JSON талбарыг plain object болгох
- `serializeLibrary()` - UserLibrary → LibraryResponse
- `serializeCustomMedia()` - CustomMedia → CustomMediaResponse (MediaType: `TV_Show` → `TV Show` хөрвүүлнэ)

### **src/services/libraryService.ts**
**Library business logic + DB үйлдлүүд:**
- `getLibrary()` - Library авах (олдохгүй бол хоосон бүтэц)
- `updateWatchlist()` - Watchlist нэмэх/хасах (upsert)
- `clearWatchlist()` - Бүгдийг устгах
- `updateProgress()` - Progress 0-100 хадгалах (JSON field)
- `updateEpisode()` - Season/episode хадгалах (JSON field)
- `deleteLibrary()` - Library бүгдийг устгах

### **src/services/customMediaService.ts**
**Custom Media business logic + DB үйлдлүүд:**
- `getCustomMedia()` - Хэрэглэгчийн бүх custom media (createdAt desc)
- `createCustomMedia()` - Шинэ үүсгэх (`TV Show` → `TV_Show` хөрвүүлж Prisma-руу)
- `deleteCustomMedia()` - Зөвхөн эзэмшигч устгаж болно (clerkUserId шалгана)

### **src/controllers/libraryController.ts**
**Library API handlers** (`/api/v1/library`):
- `GET /` - getLibraryHandler
- `PATCH /watchlist` - updateWatchlistHandler (validation: watchlistUpdateSchema)
- `DELETE /watchlist` - clearWatchlistHandler
- `PATCH /progress/:mediaId` - updateProgressHandler (validation: progressUpdateSchema)
- `PATCH /episodes/:mediaId` - updateEpisodeHandler (validation: episodeUpdateSchema)
- `DELETE /` - deleteLibraryHandler

### **src/controllers/customMediaController.ts**
**Custom Media API handlers** (`/api/v1/custom-media`):
- `GET /` - getCustomMediaHandler
- `POST /` - createCustomMediaHandler (validation: customMediaCreateSchema)
- `DELETE /:mediaId` - deleteCustomMediaHandler (validation: customMediaDeleteSchema)

### **src/routes/libraryRoutes.ts**
**Library routes** - `authRequired` middleware + validation middleware нэмэгдсэн.

### **src/routes/customMediaRoutes.ts**
**Custom Media routes** - `authRequired` middleware + validation middleware нэмэгдсэн.

### **src/routes/index.ts**
**Route aggregation** - `/library` ба `/custom-media` prefix-тэй холбогдог.

### **src/types/index.ts**
**TypeScript interfaces:**
- `LibraryResponse`, `CustomMediaResponse` - API response types
- `WatchlistUpdateRequest`, `ProgressUpdateRequest`, `EpisodeUpdateRequest`, `CustomMediaCreateRequest` - Request body types
- `ApiResponse`, `ApiSuccessResponse`, `ApiErrorResponse` - Generic API response
- Prisma types export: `UserLibrary`, `CustomMedia`, `MediaType`

---

## ✅ Шалгалтын Үр Дүн

| Шалгалт | Үр дүн |
|---------|--------|
| **TypeScript compile** (`npx tsc --noEmit`) | ✅ 0 алдаа |
| **Build** (`npm run build`) | ✅ Амжилттай |
| **API Contract (Frontend ↔ Backend)** | ✅ 100% тохирох |
| **Database schema** | ✅ Зөв (UserLibrary, CustomMedia) |
| **Authentication** | ✅ Clerk middleware зөв |
| **Validation** | ✅ Zod schemas бүрэн |
| **Error handling** | ✅ Global + Prisma error codes |
| **CORS** | ✅ API_ORIGINS-оос тохируулагдсан |
| **Vercel deployment** | ✅ vercel.json тохируулагдсан |
| **Environment validation** | ✅ Required variables шалгагдсан |

---

## 🔗 Frontend-тай API Contract

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/library` | Library авах |
| PATCH | `/api/v1/library/watchlist` | Watchlist нэмэх/хасах |
| DELETE | `/api/v1/library/watchlist` | Бүх watchlist устгах |
| PATCH | `/api/v1/library/progress/:mediaId` | Progress хадгалах |
| PATCH | `/api/v1/library/episodes/:mediaId` | Episode хадгалах |
| DELETE | `/api/v1/library` | Library устгах |
| GET | `/api/v1/custom-media` | Custom media жагсаалт |
| POST | `/api/v1/custom-media` | Custom media үүсгэх |
| DELETE | `/api/v1/custom-media/:mediaId` | Custom media устгах |

**Response Format:**
```json
// Success
{ "success": true, "data": {...}, "message": "..." }

// Error
{ "success": false, "error": "ERROR_CODE", "message": "..." }
```

---

## 🚀 Асаах Заавар

### Local Development:
```bash
cd tv-backend
cp .env.example .env
# .env файлыг тохируулах (DATABASE_URL, CLERK keys, API_ORIGINS)
npm install
npm run prisma:generate
npm run prisma:push    # DB schema push хийх
npm run dev            # tsx watch src/server.ts
```

### Vercel Deployment:
1. Vercel project үүсгэх
2. Environment variables тохируулах:
   - `DATABASE_URL` (Neon PostgreSQL)
   - `CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`
   - `API_ORIGINS` (frontend URL)
   - `NODE_ENV=production`
3. Deploy хийх (vercel.json тохируулагдсан)

---

## 🗑️ Устгагдсан/Цэвэрлэгдсэн Зүйлс

1. **Duplicate файлууд** - Олдсонгүй (бүх файл зөв байрлаж байна)
2. **Unused dependencies** - `package.json` дотор зөвхөн хэрэглэгдэх dependencies байна
3. **Generated files** - `/src/generated/prisma` .gitignore-д байгаа тул commit хийгдэхгүй
4. **Migration files** - `prisma/migrations/` .gitignore-д байгаа
5. **prisma7.config.ts** - .gitignore-д байгаа (Prisma 7 config)

---

## 📝 Дүгнэлт

**tv-backend проет цэвэр, зөв бүтэцтэй, production-ready байна.**

- ✅ Clean architecture (controllers → services → database)
- ✅ Type-safe (TypeScript strict mode, Zod validation)
- ✅ Serverless compatible (Vercel + PrismaPg adapter)
- ✅ Security (Helmet, CORS, Clerk auth, input sanitization)
- ✅ Error handling (global, typed, Prisma error codes)
- ✅ Mongolian comments (бүх файлд)
- ✅ Frontend API contract 100% тохирох
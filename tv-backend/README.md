# CINEMORA TV Backend

Энэ нь **CINEMORA** кино/TV track аппликейшны backend API юм.  
TypeScript, Express.js, Prisma ORM, Neon PostgreSQL ашиглан бүтээгдсэн.

---

## 📁 Фолдер бүтэц

```
tv-backend/
├── prisma/
│   └── schema.prisma           # Database schema (PostgreSQL)
├── prisma7.config.ts           # Prisma 7 CLI тохиргоо
├── src/
│   ├── config/                 # Тохиргоо (env, database)
│   │   ├── env.ts              # Environment variable validation
│   │   └── database.ts         # Prisma client + PrismaPg singleton
│   ├── controllers/            # HTTP request/response удирдлага
│   │   ├── libraryController.ts
│   │   └── customMediaController.ts
│   ├── routes/                 # API route-ууд
│   │   ├── libraryRoutes.ts
│   │   ├── customMediaRoutes.ts
│   │   └── index.ts
│   ├── services/               # Business logic (database үйлдэл)
│   │   ├── libraryService.ts
│   │   └── customMediaService.ts
│   ├── middleware/             # Express middleware
│   │   ├── errorHandler.ts     # Алдаа барьж JSON response буцаана
│   │   ├── validation.ts       # Request validation (Zod)
│   │   └── auth.ts             # Clerk authentication (401 JSON)
│   ├── utils/                  # Helper function-ууд
│   │   ├── apiResponse.ts      # Standard JSON response
│   │   ├── validation.ts       # Zod schema-ууд
│   │   └── helpers.ts          # Ерөнхий helper ба serializer-ууд
│   ├── types/                  # TypeScript type-ууд
│   │   └── index.ts
│   ├── app.ts                  # Express app factory
│   └── server.ts               # Entry point (local + Vercel)
├── .env.example                # Environment variable жишээ
├── .gitignore
├── package.json
├── tsconfig.json
├── vercel.json                 # Vercel deployment config
└── README.md
```

---

## 🚀 API Endpoint-ууд

Бүх endpoint `/api/v1` prefix-тэй.  
Authentication: **Clerk Bearer token** шаардлагатай (health check-оос гадна).

### Library API (`/api/v1/library`)

| Method | Path | Тайлбар |
|--------|------|---------|
| `GET` | `/` | Хэрэглэгчийн library авах (watchlist, progress, episodes) |
| `PATCH` | `/watchlist` | Watchlist-д нэмэх/устгах `{ "mediaId": "...", "saved": true }` |
| `DELETE` | `/watchlist` | Бүх watchlist устгах |
| `PATCH` | `/progress/:mediaId` | Progress хадгалах (0-100) `{ "progress": 50 }` |
| `PATCH` | `/episodes/:mediaId` | Episode хадгалах `{ "season": 1, "episode": 3 }` |
| `DELETE` | `/` | Library бүгдийг устгах |

### Custom Media API (`/api/v1/custom-media`)

| Method | Path | Тайлбар |
|--------|------|---------|
| `GET` | `/` | Хэрэглэгчийн custom media жагсаалт авах |
| `POST` | `/` | Шинэ custom media үүсгэх (Movie/TV Show) |
| `DELETE` | `/:mediaId` | Custom media устгах (зөвхөн эзэмшигч) |

### Health Check

| Method | Path | Тайлбар |
|--------|------|---------|
| `GET` | `/health` | Server ажиллаж байгаа эсэхийг шалгах (auth шаардлагагүй) |

---

## 🗄️ Database Schema

### UserLibrary
Хэрэглэгчийн watchlist жагсаалт, үзсэн явц, episode progress хадгална.

| Филд | Төрөл | Тайлбар |
|------|-------|---------|
| `id` | String (CUID) | Primary key |
| `clerkUserId` | String (Unique) | Clerk user ID |
| `watchlistIds` | String[] | Watchlist-д байгаа media ID-ууд |
| `progress` | JSON | `{ "mediaId": progress(0-100) }` |
| `episodes` | JSON | `{ "mediaId": { "season": 1, "episode": 3 } }` |
| `createdAt` | DateTime | Үүсгэсэн огноо |
| `updatedAt` | DateTime | Засварласан огноо |

### CustomMedia
Хэрэглэгч өөртөө үүсгэсэн кино/TV show хадгална.

| Филд | Төрөл | Тайлбар |
|------|-------|---------|
| `id` | String (CUID) | Primary key |
| `clerkUserId` | String (Index) | Clerk user ID |
| `title` | String (200) | Нэр |
| `type` | Enum | "Movie" \| "TV_Show" |
| `poster` | String (2000) | Poster URL |
| `backdrop` | String (2000) | Backdrop URL |
| `genres` | String[] | Жанрууд |
| `year` | Int? | Жил |
| `rating` | Float | Үнэлгээ (0-10) |
| `duration` | String (100) | Үргэлжлэх хугацаа |
| `synopsis` | Text | Товч танилцуулга |
| `tagline` | String (500) | Слоган |
| `cast` | String[] | Жүжигчдийн жагсаалт |
| `totalSeasons` | Int | Улирлын тоо (TV Show) |
| `episodesPerSeason` | Int | Улирал бүрийн ангийн тоо |
| `isCustom` | Boolean | Custom media эсэх |
| `createdAt` | DateTime | Үүсгэсэн огноо |
| `updatedAt` | DateTime | Засварласан огноо |

---

## 🔧 Суулгах болон Ажиллуулах

### 1. Dependencies суулгах

```bash
npm install
```

### 2. Environment variables тохируулах

```bash
cp .env.example .env
```

`.env` файлыг нээж дараах утгуудыг оруулна:

```env
# Neon PostgreSQL connection string (sslmode=require шаардлагатай)
DATABASE_URL="postgresql://user:password@host.neon.tech/dbname?sslmode=require"

# Clerk Authentication (https://dashboard.clerk.com)
CLERK_PUBLISHABLE_KEY=pk_test_xxx
CLERK_SECRET_KEY=sk_test_xxx

# Frontend URL (CORS)
API_ORIGINS=https://your-frontend.vercel.app,http://localhost:3000

PORT=4000
NODE_ENV=development
```

### 3. Database schema push хийх (development)

```bash
npm run prisma:push
```

Эсвэл migration ашиглах:

```bash
npm run prisma:migrate
```

### 4. Development server асаах

```bash
npm run dev
```

Server `http://localhost:4000` дээр ажиллана.  
Health check: `http://localhost:4000/health`

### 5. Production build

```bash
npm run build
npm start
```

---

## ☁️ Neon PostgreSQL Холбох

### 1. Neon дээр project үүсгэх
- https://console.neon.tech руу ороорой
- "Create Project" дарж database үүсгэнэ

### 2. Connection string авах
- Project dashboard-ээс "Connection Details" дарна
- `postgresql://user:password@host.neon.tech/dbname?sslmode=require` форматтай string-г хуулна
- **Маш чухал:** `?sslmode=require` parameter байх ёстой (Neon SSL шаардаг)

### 3. .env дээр тохируулах
```env
DATABASE_URL="postgresql://user:password@host.neon.tech/dbname?sslmode=require"
```

### 4. Schema push хийх
```bash
npm run prisma:push
```

### 5. Connection шалгах
```bash
npm run dev
```
Console-д `✅ Connected to Neon PostgreSQL` хэвлэгдэх ёстой.

---

## 🔐 Environment Variables

| Variable | Required | Default | Тайлбар |
|----------|----------|---------|---------|
| `DATABASE_URL` | ✅ | - | Neon PostgreSQL connection string |
| `CLERK_PUBLISHABLE_KEY` | ✅ | - | Clerk publishable key |
| `CLERK_SECRET_KEY` | ✅ | - | Clerk secret key |
| `API_ORIGINS` | ❌ | `http://localhost:3000` | CORS allowed origins (comma-separated) |
| `PORT` | ❌ | `4000` | Server port |
| `NODE_ENV` | ❌ | `development` | `development` \| `production` |

---

## 🛡️ Security Features

- **Helmet.js** - Security headers
- **CORS** - Configured allowed origins only
- **Clerk Auth** - JWT token verification
- **Input Validation** - Zod schema validation
- **SQL Injection Prevention** - Prisma ORM (parameterized queries)
- **Rate Limiting** - TODO: Add if needed
- **Environment Variables** - No secrets in code

---

## 📝 Request/Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message"
}
```

### Error Response
```json
{
  "success": false,
  "error": "ERROR_CODE",
  "message": "Human readable message"
}
```

### Common Error Codes
- `UNAUTHORIZED` (401) - Token байхгүй эсвэл дууссан
- `FORBIDDEN` (403) - CORS origin зөвшөөрөгдөөгүй
- `NOT_FOUND` (404) - Route эсвэл resource олдсонгүй
- `VALIDATION_ERROR` (400) - Request body/query/params буруу
- `INTERNAL_SERVER_ERROR` (500) - Server алдаа

---

## 🧪 Testing

```bash
# Health check
curl http://localhost:4000/health

# Library endpoints (Bearer token шаардлагатай)
curl -H "Authorization: Bearer <token>" http://localhost:4000/api/v1/library
```

---

## 🚀 Vercel Deployment

1. Vercel дээр project import хийх
2. Environment variables тохируулах (Settings > Environment Variables)
3. Deploy

`vercel.json` дээрх тохиргоо ашиглагдана:
- Entry point: `src/server.ts`
- Max duration: 30s
- Node.js runtime

---

## 🐛 Түгээмэл Алдаанууд болон Шийдэл

### 1. "Missing required environment variables"
**Асуудал:** `.env` файл байхгүй эсвэл variable дутуу  
**Шийдэл:** `.env.example`-ыг `.env` болгон хуулж, бүх утга оруулна уу

### 2. "Can't reach database server" / "Connection terminated"
**Асуудал:** Neon connection string буруу эсвэх SSL тохиргоогүй  
**Шийдэл:** 
- `DATABASE_URL` зөв эсэхийг шалгана уу
- `?sslmode=require` параметр байгаа эсэхийг шалгана уу
- Neon project "Active" төлөвтэй эсэхийг шалгана уу (free tier 5 минут идэвхгүй бол idle болно)

### 3. "Origin is not allowed by CORS"
**Асуудал:** Frontend URL `API_ORIGINS`-д байхгүй  
**Шийдэл:** `.env` дээр `API_ORIGINS`/frontend URL нэмнэ уу

### 4. "Authentication required" (401)
**Асуудал:** Clerk token байхгүй эсвэл дууссан  
**Шийдэл:** Frontend-ээс `getToken()` ашиглан шинэ token авах

### 5. Prisma schema push алдаа
**Асуудал:** Database schema sync хийгдээгүй  
**Шийдэл:** `npm run prisma:push` эсвэл `npm run prisma:migrate` ажиллуулна уу

### 6. TypeScript compile алдаа
**Асуудал:** Type алдаа эсвэл import path буруу  
**Шийдэл:** `npm run build` ажиллуулж алдааг шалгана уу

---

## 📦 Dependency-ууд

### Production
- `@clerk/express` - Clerk authentication
- `@prisma/client` - Prisma ORM client
- `cors` - CORS middleware
- `dotenv` - Environment variables
- `express` - Web framework
- `helmet` - Security headers
- `zod` - Schema validation

### Development
- `@prisma/prisma7` - Prisma CLI
- `@types/cors` - TypeScript types
- `@types/express` - TypeScript types
- `@types/node` - TypeScript types
- `tsx` - TypeScript execution (dev)
- `typescript` - TypeScript compiler

---

## 🔄 Frontend Integration

Frontend (`tv-tracker/frontend`) дараах environment variable шаарддаг:

```env
# frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxx
```

API base URL: `NEXT_PUBLIC_API_URL/api/v1`

Frontend `libraryApi.js` доорх function-ууд ашигладаг:
- `requestLibrary(path, getToken)` - Library API
- `getCustomMedia(getToken)` - Custom media авах
- `createCustomMedia(getToken, data)` - Custom media үүсгэх
- `deleteCustomMedia(getToken, mediaId)` - Custom media устгах

---

## 📄 License

Private project - CINEMORA team.
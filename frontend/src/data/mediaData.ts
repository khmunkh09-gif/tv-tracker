// Энэ файл бүх media өгөгдөл (Movies, TV Shows) агуулна.
// Тимоор бүрт trailer ID, poster, backdrop, genre, cast зэрэг мэдээлэл байдаг.

import type { MediaItem } from "@/types";

// ============================================================================
// 1. ТРЕЙЛЕР ХОЛБООСУУД (YouTube ID-аас автоматаар embed & watch URL үүсгэнэ)
// ============================================================================
const TRAILER_IDS = {
  dune2: "Way9Dexny3w",
  interstellar: "zSWdZVtXT7E",
  infinityWar: "6ZfuNTqbHE8",
  oppenheimer: "uYPbbksJxIg",
  bladeRunner: "gCcx85zbxz4",
  severance: "xEQP4VVuyrY",
  theBear: "y-cqqAJIXhs",
  vikings: "Yi4YnwFT7Gk",
  edgerunners: "JtqIas3bYhg",
  demonSlayer: "VQGCKyvzIM4",
  soloLeveling: "YvGSK8mIlt8",
  blackClover: "PrgxJ1_sUcs",
  dressUpDarling: "1CFULeMFhIo",
  jujutsuKaisen: "YKJyP8L6QEs",
  inTime: "rnRLuX5K1S8",
} as const;

export const TRAILERS = Object.fromEntries(
  Object.entries(TRAILER_IDS).map(([key, id]) => [
    key,
    {
      embedUrl: `https://www.youtube.com/embed/${id}`,
      watchUrl: `https://www.youtube.com/watch?v=${id}`,
    },
  ])
) as Record<keyof typeof TRAILER_IDS, { embedUrl: string; watchUrl: string }>;

// ============================================================================
// 2. НҮҮЦ ЗУРАГ БА БҮТЭЭЛ ҮҮСГЭХ ТУСЛАХ ФУНКЦ
// ============================================================================
export const FALLBACK_POSTER = "https://images.alphacoders.com/135/1354199.jpeg";
export const FALLBACK_BACKDROP = FALLBACK_POSTER;

/**
 * createMediaItem - Бүтээлийн объект үүсгэх
 * Дутуу талбаруудыг анхны утгаар нөхөж, зөв форматтой объект болгоно.
 */
interface CreateMediaItemInput {
  id: string;
  title: string;
  type: "Movie" | "TV Show";
  category?: string;
  year: number;
  rating: number;
  duration: string;
  genres?: string[];
  featured?: boolean;
  accentGradient?: string;
  badge?: string;
  tagline?: string;
  synopsis?: string;
  cast?: string[];
  poster?: string;
  posterAlt?: string;
  backdrop?: string;
  trailer?: (typeof TRAILERS)[keyof typeof TRAILERS];
  trailerNote?: string;
  defaultProgress?: number;
  defaultEpisode?: { season: number; episode: number; totalSeasons: number; episodesPerSeason: number } | null;
}

function createMediaItem(item: CreateMediaItemInput): MediaItem {
  const poster = item.poster || FALLBACK_POSTER;
  const safeTrailer = item.trailer || {
    embedUrl: "",
    watchUrl: "https://www.youtube.com",
  };

  return {
    id: item.id,
    title: item.title,
    type: item.type,
    category: item.category,
    year: item.year,
    rating: item.rating,
    duration: item.duration,
    genres: item.genres || [],
    featured: item.featured ?? false,
    accentGradient: item.accentGradient || "from-zinc-700/35 via-zinc-900/75 to-obsidian",
    badge: item.badge || "",
    tagline: item.tagline || "",
    synopsis: item.synopsis || "",
    cast: item.cast || [],
    poster,
    posterAlt: item.posterAlt || `${item.title} албан ёсны постер зураг`,
    backdrop: item.backdrop || poster || FALLBACK_BACKDROP,
    trailerEmbedUrl: safeTrailer.embedUrl,
    trailerWatchUrl: safeTrailer.watchUrl,
    trailerNote: item.trailerNote || "Official Trailer",
    defaultProgress: item.defaultProgress ?? 0,
    defaultEpisode: item.defaultEpisode ?? null,
  };
}

// ============================================================================
// 3. КИНОНУУД (7 бүтээл)
// ============================================================================
export const MOVIE_ITEMS: MediaItem[] = [
  createMediaItem({
    id: "cnm-01",
    title: "Dune: Part Two",
    type: "Movie",
    category: "Sci-Fi & Adventure",
    year: 2024,
    rating: 8.5,
    duration: "2h 46m",
    genres: ["Sci-Fi", "Adventure", "Drama", "Action"],
    featured: true,
    accentGradient:
      "https://i.pinimg.com/736x/04/f0/de/04f0de05d3f868f1925bbad3ad3b2ee4.jpg",
    badge: "IMAX 4K HDR",
    tagline:
      "Хязгааргүй элсэн цөл хувь заяаг захирах үед ганц хүн бүх ертөнцийн дэг журмыг өөрчилнө.",
    synopsis:
      "Сансар огторгуйн хамгийн үнэ цэнтэй нөөц болох Спайс-ийн эх нутаг Арракис гаригт залуу Пол Атрейдес Чани болон цөлийн фрименүүдтэй хүчээ нэгтгэн, гэр бүлийг нь сүйрүүлсэн Харконненуудаас өшөөгөө авахаар их тулааныг эхлүүлнэ.",
    cast: [
      "Тимоти Шаламе (Пол Атрейдес)",
      "Зендая (Чани)",
      "Ребекка Фергюсон (Леди Жессика)",
      "Хавьер Бардем (Стилгар)",
      "Жош Бролин (Гурни Халлек)",
      "Остин Батлер (Фейд-Раута Харконнен)",
      "Флоренс Пью (Гүнж Ирулан)",
    ],
    poster:
      "https://i.pinimg.com/736x/f0/ec/77/f0ec776695940497c14405f2b68fefab.jpg",
    trailer: TRAILERS.dune2,
    trailerNote: "Official Warner Bros. Trailer • 4K HDR",
    defaultProgress: 64,
  }),
  createMediaItem({
    id: "cnm-16",
    title: "In Time",
    type: "Movie",
    category: "Sci-Fi & Thriller",
    year: 2011,
    rating: 6.7,
    duration: "1h 49m",
    genres: ["Sci-Fi", "Thriller", "Action"],
    featured: false,
    accentGradient: "from-emerald-600/35 via-slate-950/75 to-obsidian",
    badge: "SCI-FI THRILLER",
    tagline:
      "Цаг хугацаа мөнгө болсон ертөнцөд баячууд мөнх амьдарч, ядуус хором бүрийн төлөө тэмцэнэ.",
    synopsis:
      "Ирээдүйн нийгэмд хүмүүс 25 нас хүрээд хөгшрөхөө больж, түүнээс хойш зөвхөн бугуйн дээрх цагны хугацаагаараа амьдардаг болно. Ядуу ажилчин Уилл Салас гэнэтийн тохиолдлоор зуун жилийн хугацаатай болsohnоо дараа хүн амины хэрэгт гүтгэгдэж, баян эцгийн охиныг дагуулан цаг хугацааны шударга бус тогтолцооны эсрэг оргоно.",
    cast: [
      "Жастин Тимберлейк (Уилл Салас)",
      "Аманда Сейфрид (Сильвиа Вайс)",
      "Киллиан Мёрфи (Рэймонд Леон)",
      "Оливиа Уайлд (Рэйчел Салас)",
      "Мэтт Бомер (Хенри Хамильтон)",
    ],
    poster: "https://images.static-bluray.com/products/20/7082_1_front.jpg",
    backdrop: "https://ntvb.tmsimg.com/assets/p8640610_v_h10_aa.jpg?w=1280&h=720",
    trailer: TRAILERS.inTime,
    trailerNote: "Official 20th Century Fox Trailer • HD",
  }),
  createMediaItem({
    id: "cnm-02",
    title: "Interstellar",
    type: "Movie",
    category: "Sci-Fi & Adventure",
    year: 2014,
    rating: 8.7,
    duration: "2h 49m",
    genres: ["Sci-Fi", "Drama", "Adventure"],
    featured: true,
    accentGradient:
      "https://i.pinimg.com/1200x/0c/8e/c9/0c8ec959fdba4275018f0add55fe3c3c.jpg",
    badge: "IMAX MASTERPIECE",
    tagline:
      "Дэлхий сүйрлийн ирмэгт тулах үед ганц сансрын нисгэгч хүн төрөлхтний шинэ гэр олохоор цаг хугацаа, орон зайг туулна.",
    synopsis:
      "Уур амьсгалын өөрчлөлт, өлсгөлөнд нэрвэгдсэн дэлхийг аврахын тулд хуучин НАСА-гийн нисгэгч Купер өөрийн хайртай охиноо орхин өтний нүхээр дамжин өөр галактикт хүрч, хүн төрөлхтөн амьдрах боломжтой шинэ гариг хайна.",
    cast: [
      "Мэттью Макконахи (Купер)",
      "Энн Хэтэуэй (Амелиа Брэнд)",
      "Жессика Честейн (Мёрф Купер)",
      "Майкл Кейн (Профессор Брэнд)",
      "Мэтт Деймон (Доктор Манн)",
    ],
    poster:
      "https://i.ebayimg.com/00/s/MTYwMFgxMDgw/z/T9UAAOSw1m5bBU-5/$_57.JPG?set_id=8800005007",
    backdrop: "https://images7.alphacoders.com/550/550739.jpg",
    trailer: TRAILERS.interstellar,
    trailerNote: "Official Paramount IMAX Trailer • 4K",
    defaultProgress: 45,
  }),
  createMediaItem({
    id: "cnm-04",
    title: "Avengers: Infinity War",
    type: "Movie",
    category: "Action & Adventure",
    year: 2018,
    rating: 8.4,
    duration: "2h 29m",
    genres: ["Action", "Adventure", "Sci-Fi"],
    accentGradient: "from-purple-600/35 via-indigo-950/75 to-obsidian",
    badge: "MARVEL STUDIOS",
    tagline:
      "Бүх ертөнцийн хувь заяаг атгах зургаан хязгааргүйн чулууны төлөөх их тулаан.",
    synopsis:
      "Хүчирхэг Танос орчлон ертөнцийн тэнцвэрийг барих нэрийдлээр хязгааргүйн чулуунуудыг цуглуулахаар ирэхэд Өшөө авагчид болон тэдний холбоотнууд хүн төрөлхтнийг аврахын төлөө бүх хүчээ нэгтгэн тэмцэнэ.",
    cast: [
      "Роберт Дауни Жр. (Төмөр хүн)",
      "Крис Эванс (Ахмад Америк)",
      "Крис Хемсворт (Тор)",
      "Жош Бролин (Танос)",
      "Скарлетт Йоханссон (Хар бэлэвсэн)",
    ],
    poster:
      "https://i.pinimg.com/736x/2f/bf/02/2fbf02248319c6e9152b079234b63fa4.jpg",
    trailer: TRAILERS.infinityWar,
    trailerNote: "Official Marvel Studios Trailer • 4K",
    defaultProgress: 25,
  }),
  createMediaItem({
    id: "cnm-05",
    title: "Oppenheimer",
    type: "Movie",
    category: "Sci-Fi & Drama",
    year: 2023,
    rating: 8.3,
    duration: "3h 00m",
    genres: ["Drama", "Thriller"],
    accentGradient: "from-orange-600/35 via-stone-950/70 to-obsidian",
    badge: "OSCAR WINNER",
    tagline:
      "Дэлхийг аврахын тулд түүнийг сүйрүүлэх эрсдэлтэй зэвсгийг бүтээсэн хүний түүх.",
    synopsis:
      "Дэлхийн 2-р дайны үед Манхэттэн төслийг удирдаж, анхны атомын бөмбөгийг бүтээсэн онолын физикч Ж.Роберт Оппенхаймерын шинжлэх ухааны ололт болон ёс суртахууны хүндхэн сорилтуудыг өгүүлнэ.",
    cast: [
      "Киллиан Мёрфи (Ж. Роберт Оппенхаймер)",
      "Эмили Блант (Китти Оппенхаймер)",
      "Мэтт Деймон (Лесли Гровс)",
      "Роберт Дауни Жр. (Льюис Штраус)",
      "Флоренс Пью (Жин Татлок)",
    ],
    poster:
      "https://i.pinimg.com/736x/ba/31/b2/ba31b22d9a89a4c0fcc67fd7009fc795.jpg",
    trailer: TRAILERS.oppenheimer,
    trailerNote: "Official Universal Pictures Trailer • IMAX",
  }),
  createMediaItem({
    id: "cnm-07",
    title: "Blade Runner 2049",
    type: "Movie",
    category: "Mystery & Sci-Fi",
    year: 2017,
    rating: 8.0,
    duration: "2h 44m",
    genres: ["Mystery", "Thriller", "Sci-Fi"],
    accentGradient: "from-rose-600/35 via-slate-950/75 to-obsidian",
    badge: "SCI-FI CLASSIC",
    tagline:
      "Өнгөрсөн үеийн нууц илрэхэд ирээдүйн нийгмийн үндэс ганхана.",
    synopsis:
      "Залуу блэйд раннер К олон жил нууцлагдсан аймшигт нууцыг илрүүлснээр 30 жилийн өмнө сураггүй алга болсон хуучин мөрдөгч Рик Декардыг хайж олохоор эрэлд гарна.",
    cast: [
      "Райан Гослинг (Офицер К)",
      "Харрисон Форд (Рик Декард)",
      "Ана де Армас (Жой)",
      "Жаред Лето (Ниандер Уоллес)",
    ],
    poster:
      "https://i.pinimg.com/736x/03/cf/6e/03cf6ed0cc9006d5c59de9be35612006.jpg",
    trailer: TRAILERS.bladeRunner,
    trailerNote: "Official Trailer • 4K Ultra HD",
  }),
];

// ============================================================================
// 4. ЦУВРАЛ БА АНИМЭ (9 бүтээл)
// ============================================================================
export const TV_SHOW_ITEMS: MediaItem[] = [
  createMediaItem({
    id: "cnm-03",
    title: "Severance",
    type: "TV Show",
    category: "Mystery & Sci-Fi",
    year: 2022,
    rating: 8.7,
    duration: "2 Seasons",
    genres: ["Mystery", "Drama", "Thriller", "Sci-Fi"],
    accentGradient: "from-sky-500/35 via-slate-900/70 to-obsidian",
    badge: "TOP THRILLER",
    tagline:
      "Ажил болон хувийн амьдралын дурсамжийг мэс заслаар бүрэн тусгаарлавал юу болох вэ?",
    synopsis:
      "Лумон корпорацийн ажилтнууд ажил дээрээ байхдаа хувийн амьдралаа, гэртээ харихдаа ажлаа огт санахгүй байх туршилтад орно. Гэвч ажлын байрны цаадах харанхуй нууц аажмаар илэрч эхэлнэ.",
    cast: [
      "Адам Скотт (Марк Скаут)",
      "Зак Черри (Дилан Жорж)",
      "Бритт Лоуэр (Хелли Риггс)",
      "Жон Туртурро (Ирвинг Бэйлиф)",
    ],
    poster:
      "https://i.pinimg.com/1200x/10/dd/d4/10ddd4b1754ece422f20b54cdba3174d.jpg",
    trailer: TRAILERS.severance,
    trailerNote: "Official Apple TV+ Trailer • 4K",
    defaultProgress: 80,
    defaultEpisode: { season: 1, episode: 7, totalSeasons: 2, episodesPerSeason: 9 },
  }),
  createMediaItem({
    id: "cnm-06",
    title: "The Bear",
    type: "TV Show",
    category: "Sci-Fi & Drama",
    year: 2022,
    rating: 8.6,
    duration: "3 Seasons",
    genres: ["Drama", "Comedy"],
    accentGradient: "from-emerald-600/35 via-zinc-900/75 to-obsidian",
    badge: "EMMY WINNER",
    tagline: "Гал тогооны халуун уур амьсгал, гэр бүлийн өв ба шинэ эхлэл.",
    synopsis:
      "Дэлхийн шилдэг рестораны залуу тогооч Карми ахынхаа нас барсны дараа Чикаго хотод эргэн ирж, гэр бүлийнхээ жижиг сэндвичний газрыг аврахаар өр шир, зөрчилдөөнтэй ажилтнуудтай нүүр тулна.",
    cast: [
      "Жереми Аллен Уайт (Карми Берзатто)",
      "Айо Эдебири (Сидни Адаму)",
      "Эбон Мосс-Бакрак (Ричи Жеримович)",
    ],
    poster:
      "https://i.pinimg.com/1200x/c5/13/db/c513dbb2b8067785464c6518c5bfb750.jpg",
    trailer: TRAILERS.theBear,
    trailerNote: "Official FX Trailer • HD",
    defaultProgress: 52,
    defaultEpisode: { season: 2, episode: 4, totalSeasons: 3, episodesPerSeason: 10 },
  }),
  createMediaItem({
    id: "cnm-08",
    title: "Vikings: Valhalla",
    type: "TV Show",
    category: "Action & Adventure",
    year: 2022,
    rating: 7.4,
    duration: "3 Seasons",
    genres: ["Adventure", "Action", "Drama"],
    accentGradient: "from-sky-600/35 via-slate-900/75 to-obsidian",
    badge: "EPIC SAGA",
    tagline: "Хойд зүгийн домогт дайчдын шинэ эрин ба их аян дайн.",
    synopsis:
      "Анхны викингүүдээс 100 жилийн дараа домогт аялагч Лейф Эрикссон, түүний зоригт дүү Фрейдис болон ханхүү Харальд Сигурдссон нар Английн хаант улстай хийх их тулаанд хөл тавина.",
    cast: [
      "Сэм Корлетт (Лейф Эрикссон)",
      "Фрида Густавссон (Фрейдис Эриксдоттир)",
      "Лео Сутер (Харальд Сигурдссон)",
    ],
    poster:
      "https://i.pinimg.com/1200x/5b/7c/b7/5b7cb766e5c864cf5a2f38966c230cf8.jpg",
    trailer: TRAILERS.vikings,
    trailerNote: "Official Netflix Trailer • 4K",
    defaultEpisode: { season: 1, episode: 2, totalSeasons: 3, episodesPerSeason: 8 },
  }),
  createMediaItem({
    id: "cnm-10",
    title: "Cyberpunk: Edgerunners",
    type: "TV Show",
    category: "Sci-Fi & Thriller",
    year: 2022,
    rating: 8.3,
    duration: "1 Season",
    genres: ["Animation", "Sci-Fi", "Action"],
    accentGradient: "from-pink-600/35 via-indigo-950/75 to-obsidian",
    badge: "ANIME",
    tagline: "Технологид автсан Найт-Сити хотын гудамжны хөлсний тулаанч.",
    synopsis:
      "Ирээдүйн киберпанк хотод бүх зүйлээ алдсан гудамжны хүү Дэвид Мартинез биедээ цэргийн зориулалттай кибер суулгац суулгаж, хууль бус хөлсний тулаанч буюу 'Edgerunner' болон хувирна.",
    cast: [
      "Кенн / Зак Агилар (Дэвид Мартинез)",
      "Аой Юүки / Эми Ло (Люси)",
      "Хироки Точи / Мэттью Мерсер (Мэйн)",
    ],
    poster:
      "https://i.pinimg.com/736x/a3/fe/73/a3fe7333368986655d4edce8594941ba.jpg",
    trailer: TRAILERS.edgerunners,
    trailerNote: "Official Studio Trigger Trailer • 4K",
    defaultEpisode: { season: 1, episode: 1, totalSeasons: 1, episodesPerSeason: 10 },
  }),
  createMediaItem({
    id: "cnm-11",
    title: "Demon Slayer: Kimetsu no Yaiba",
    type: "TV Show",
    category: "Anime & Action",
    year: 2019,
    rating: 8.6,
    duration: "4 Seasons",
    genres: ["Animation", "Action", "Adventure"],
    featured: true,
    accentGradient:
      "https://i.pinimg.com/1200x/30/d6/99/30d6998f89701cc5d83d45a02b257e33.jpg",
    badge: "ANIME",
    tagline: "Дүүгээ чөтгөрийн хараалаас аврахын тулд сэлэм барьсан хүүгийн аян.",
    synopsis:
      "Тайшогийн эрин үеийн Японд гэр бүлээ чөтгөрүүдэд хядуулж, цорын ганц амьд үлдсэн дүү Нэзүко нь чөтгөр болон хувирсны дараа сайхан сэтгэлт Танжиро Камадо дүүгээ хүн болгох арга хайн Чөтгөр устгагчдын эгнээнд нэгдэнэ.",
    cast: [
      "Нацүки Ханаэ / Зак Агилар (Танжиро Камадо)",
      "Акари Кито / Эбби Тротт (Нэзүко Камадо)",
      "Хиро Шимоно / Алекс Ле (Зэницү Агацүма)",
      "Ёшицүгү Мацүока / Брайс Папенбрук (Иносүкэ Хашибира)",
    ],
    poster:
      "https://i.pinimg.com/736x/ef/2d/58/ef2d58845d616cc71ef59a6e83e5cd73.jpg",
    trailer: TRAILERS.demonSlayer,
    trailerNote: "Official Aniplex Trailer • 4K",
    defaultProgress: 40,
    defaultEpisode: { season: 1, episode: 19, totalSeasons: 4, episodesPerSeason: 26 },
  }),
  createMediaItem({
    id: "cnm-12",
    title: "Solo Leveling",
    type: "TV Show",
    category: "Anime & Action",
    year: 2024,
    rating: 8.4,
    duration: "2 Seasons",
    genres: ["Animation", "Action", "Adventure"],
    featured: true,
    accentGradient:
      "https://i.pinimg.com/1200x/71/ca/8c/71ca8c5318cc7cc33825b44932f4f85b.jpg",
    badge: "ANIME",
    tagline:
      "Хамгийн сул дорой анчнаас хүн төрөлхтний цорын ганц аврагч болон хүчирхэгжсэн түүх.",
    synopsis:
      "Дэлхий ертөнц өөр хэмжээст мангасуудын үүртэй холбогдсон цагаас хойш 'Хамгийн сул зэвсэг' гэгддэг байсан E зэрэглэлийн анчин Сон Жин-Вү нууц гянданд амь өрссөн сорилтыг давснаар зөвхөн өөрөө түвшин ахих нууцлаг 'Систем'-ийн эзэн болно.",
    cast: [
      "Тайто Бан / Алекс Ле (Сон Жин-Вү)",
      "Рэйна Уэда / Мишель Рохас (Ча Хэ-Ин)",
      "Гэнта Накамүра / Жастин Бринер (Ю Жин-Хо)",
    ],
    poster:
      "https://i.pinimg.com/1200x/f3/fb/a1/f3fba1ba2ae1e5d2f696ea52e262518e.jpg",
    trailer: TRAILERS.soloLeveling,
    trailerNote: "Official Crunchyroll Trailer • 4K",
    defaultProgress: 75,
    defaultEpisode: { season: 1, episode: 12, totalSeasons: 2, episodesPerSeason: 12 },
  }),
  createMediaItem({
    id: "cnm-13",
    title: "Black Clover",
    type: "TV Show",
    category: "Anime & Adventure",
    year: 2017,
    rating: 8.2,
    duration: "4 Seasons",
    genres: ["Animation", "Action", "Adventure", "Comedy"],
    accentGradient: "from-red-600/35 via-zinc-950/75 to-obsidian",
    badge: "ANIME",
    tagline:
      "Ид шидгүй төрсөн ч Шидтэний хаан болохоор зүтгэх хүүгийн цуцашгүй тэмцэл.",
    synopsis:
      "Ид шид бүхнийг шийддэг ертөнцөд ямар ч ид шидийн хүчгүй төрсөн Аста болон гоц авьяастай өргөмөл ах Юно нар Хошоонгорын хаант улсын дээд оргил болох 'Шидтэний хаан' цолын төлөө өрсөлдөнө.",
    cast: [
      "Гакүто Каживара / Даллас Рид (Аста)",
      "Нобүнага Шимазаки / Мика Солусод (Юно)",
      "Жүничи Сүвабэ / Кристофер Сабат (Ями Сүкэхиро)",
      "Кана Юүки / Жилл Харрис (Ноэль Сильва)",
    ],
    poster:
      "https://i.pinimg.com/1200x/e1/03/28/e10328da64c3fa59e5cd2413e940e690.jpg",
    trailer: TRAILERS.blackClover,
    trailerNote: "Official Crunchyroll Trailer • HD",
    defaultProgress: 30,
    defaultEpisode: { season: 1, episode: 45, totalSeasons: 4, episodesPerSeason: 51 },
  }),
  createMediaItem({
    id: "cnm-14",
    title: "My Dress-Up Darling",
    type: "TV Show",
    category: "Anime & Comedy",
    year: 2022,
    rating: 8.1,
    duration: "1 Season",
    genres: ["Animation", "Comedy", "Drama"],
    accentGradient: "from-pink-500/35 via-purple-950/75 to-obsidian",
    badge: "ANIME",
    tagline:
      "Уламжлалт хүүхэлдэй урлагч хүү болон косплейд дурлагч охины гэнэтийн нөхөрлөл.",
    synopsis:
      "Хина хүүхэлдэйний хувцас оёх авьяастай ч бусдаас дөлдөг Вакана Гожо ангийнхаа хамгийн нийтэч, үзэсгэлэнтэй охин Марин Китагавагийн косплей хувцсыг урлаж өгөхөөр болсноор тэдний хөгжилтэй, дотно түүх эхэлнэ.",
    cast: [
      "Хина Сүгүта / Амалиа Виллареал (Марин Китагава)",
      "Шоя Ишигэ / Пол Дейт (Вакана Гожо)",
      "Ацүми Тэнэзаки / Риса Мэй (Сажүна Инүи)",
    ],
    poster:
      "https://i.pinimg.com/736x/9e/1f/48/9e1f4817da14afe6273ffc82b92d3789.jpg",
    trailer: TRAILERS.dressUpDarling,
    trailerNote: "Official Aniplex Trailer • HD",
    defaultEpisode: { season: 1, episode: 1, totalSeasons: 1, episodesPerSeason: 12 },
  }),
  createMediaItem({
    id: "cnm-15",
    title: "Jujutsu Kaisen",
    type: "TV Show",
    category: "Anime & Action",
    year: 2020,
    rating: 8.5,
    duration: "2 Seasons",
    genres: ["Animation", "Action", "Thriller"],
    accentGradient: "from-indigo-600/35 via-red-950/75 to-obsidian",
    badge: "ANIME",
    tagline:
      "Хараалын хааны хурууг залгисан ахлах сургуулийн сурагчийн харанхуй тулаан.",
    synopsis:
      "Найзуудаа аврахын тулд эртний хүчирхэг хараал Рёмэн Сүкүнагийн хурууг залгисан Юүжи Итадори өөрийн биед шүглэсэн чөтгөрийг хянаж, бусад хараалуудыг устгахаар Жүжүцүгийн илбэчний сургуульд элсэнэ.",
    cast: [
      "Жүня Эноки / Адам МакАртур (Юүжи Итадори)",
      "Юүма Учида / Робби Дэймонд (Мэгүми Фүшигүро)",
      "Юүичи Накамүра / Кайжи Танг (Саторү Гожо)",
    ],
    poster:
      "https://i.pinimg.com/736x/f6/e1/95/f6e1956fb101d1cfb3b99229e8479423.jpg",
    trailer: TRAILERS.jujutsuKaisen,
    trailerNote: "Official TOHO Animation Trailer • 4K",
    defaultProgress: 60,
    defaultEpisode: { season: 2, episode: 14, totalSeasons: 2, episodesPerSeason: 24 },
  }),
];

// ============================================================================
// 5. НЭГДСЭН ЖАГСААЛТ БА ШҮҮЛТҮҮРҮҮД
// ============================================================================
export const MEDIA_ITEMS: MediaItem[] = [...MOVIE_ITEMS, ...TV_SHOW_ITEMS];

export const MOVIES_BY_CATEGORY = MOVIE_ITEMS.reduce((groups, movie) => {
  const key = movie.category || "Бусад";
  (groups[key] ??= []).push(movie);
  return groups;
}, {} as Record<string, MediaItem[]>);

export const GENRE_FILTERS = [
  "All",
  "Sci-Fi",
  "Thriller",
  "Action",
  "Drama",
  "Mystery",
  "Crime",
  "Adventure",
  "Comedy",
  "Animation",
] as const;

export const TYPE_FILTERS = ["All", "Movie", "TV Show"] as const;

export type GenreFilter = (typeof GENRE_FILTERS)[number];
export type TypeFilter = (typeof TYPE_FILTERS)[number];
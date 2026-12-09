// Энэ файл Media items-ийн орчуулгуудыг (English/Mongolian) агуулна.
// localizeMediaItem функц ашиглан хэлээр л зөв текст авах боломжтой.

import type { MediaItem } from "@/types";

// ============================================================================
// 1. АНГЛИ ХЭЛНИЙ ОРЧИЛГАЛУУД
// ============================================================================
const ENGLISH_MEDIA: Record<string, Partial<MediaItem>> = {
  "cnm-01": {
    tagline:
      "On an endless desert, one man's destiny could reshape the order of the universe.",
    synopsis:
      "On Arrakis, home to the universe's most valuable resource, spice, Paul Atreides joins Chani and the Fremen to wage war against the Harkonnens who destroyed his family.",
    cast: [
      "Timothée Chalamet (Paul Atreides)",
      "Zendaya (Chani)",
      "Rebecca Ferguson (Lady Jessica)",
      "Javier Bardem (Stilgar)",
      "Josh Brolin (Gurney Halleck)",
      "Austin Butler (Feyd-Rautha Harkonnen)",
      "Florence Pugh (Princess Irulan)",
    ],
    duration: "2h 46m",
    badge: "IMAX 4K HDR",
    trailerNote: "Official Warner Bros. Trailer • 4K HDR",
  },
  "cnm-16": {
    tagline: "In a world where time is money, every second is a fight for survival.",
    synopsis:
      "In a future where people stop aging at 25 and live on the time left on their clocks, factory worker Will Salas is framed for murder after inheriting a century. He escapes with a wealthy heiress to challenge the system.",
    cast: [
      "Justin Timberlake (Will Salas)",
      "Amanda Seyfried (Sylvia Weis)",
      "Cillian Murphy (Raymond Leon)",
      "Olivia Wilde (Rachel Salas)",
      "Matt Bomer (Henry Hamilton)",
    ],
    duration: "1h 49m",
    badge: "SCI-FI THRILLER",
    trailerNote: "Official 20th Century Fox Trailer • HD",
  },
  "cnm-02": {
    tagline:
      "As Earth faces extinction, one pilot journeys through time and space to find humanity a new home.",
    synopsis:
      "With Earth devastated by climate change and famine, former NASA pilot Cooper leaves his daughter behind and travels through a wormhole to search another galaxy for a habitable world.",
    cast: [
      "Matthew McConaughey (Cooper)",
      "Anne Hathaway (Amelia Brand)",
      "Jessica Chastain (Murph Cooper)",
      "Michael Caine (Professor Brand)",
      "Matt Damon (Dr. Mann)",
    ],
    duration: "2h 49m",
    badge: "IMAX MASTERPIECE",
    trailerNote: "Official Paramount IMAX Trailer • 4K",
  },
  "cnm-04": {
    tagline:
      "A battle for the six Infinity Stones will decide the fate of the universe.",
    synopsis:
      "When the mighty Thanos sets out to collect the Infinity Stones in the name of universal balance, the Avengers and their allies join forces to save life across the cosmos.",
    cast: [
      "Robert Downey Jr. (Iron Man)",
      "Chris Evans (Captain America)",
      "Chris Hemsworth (Thor)",
      "Josh Brolin (Thanos)",
      "Scarlett Johansson (Black Widow)",
    ],
    duration: "2h 29m",
    badge: "MARVEL STUDIOS",
    trailerNote: "Official Marvel Studios Trailer • 4K",
  },
  "cnm-05": {
    tagline:
      "The story of the man who risked destroying the world to save it.",
    synopsis:
      "The scientific achievements and moral dilemmas of theoretical physicist J. Robert Oppenheimer, who led the Manhattan Project and helped create the first atomic bomb during World War II.",
    cast: [
      "Cillian Murphy (J. Robert Oppenheimer)",
      "Emily Blunt (Kitty Oppenheimer)",
      "Matt Damon (Leslie Groves)",
      "Robert Downey Jr. (Lewis Strauss)",
      "Florence Pugh (Jean Tatlock)",
    ],
    duration: "3h 00m",
    badge: "OSCAR WINNER",
    trailerNote: "Official Universal Pictures Trailer • IMAX",
  },
  "cnm-07": {
    tagline:
      "A buried secret threatens to shake the foundations of the future.",
    synopsis:
      "When young blade runner K uncovers a long-buried secret, he sets out to find former blade runner Rick Deckard, who has been missing for 30 years.",
    cast: [
      "Ryan Gosling (Officer K)",
      "Harrison Ford (Rick Deckard)",
      "Ana de Armas (Joi)",
      "Jared Leto (Niander Wallace)",
    ],
    duration: "2h 44m",
    badge: "SCI-FI CLASSIC",
    trailerNote: "Official Trailer • 4K Ultra HD",
  },
  "cnm-03": {
    tagline:
      "What if surgery could completely separate your work memories from your personal life?",
    synopsis:
      "Employees at Lumon undergo an experiment that separates their work memories from their personal lives. But the dark secrets behind the workplace begin to surface.",
    cast: [
      "Adam Scott (Mark Scout)",
      "Zach Cherry (Dylan George)",
      "Britt Lower (Helly Riggs)",
      "John Turturro (Irving Bailiff)",
    ],
    duration: "2 Seasons",
    badge: "TOP THRILLER",
    trailerNote: "Official Apple TV+ Trailer • 4K",
  },
  "cnm-06": {
    tagline: "A high-pressure kitchen, a family legacy, and a chance to start over.",
    synopsis:
      "After his brother's death, acclaimed young chef Carmy returns to Chicago to save the family's small sandwich shop, facing debt and a demanding team along the way.",
    cast: [
      "Jeremy Allen White (Carmy Berzatto)",
      "Ayo Edebiri (Sydney Adamu)",
      "Ebon Moss-Bachrach (Richie Jerimovich)",
    ],
    duration: "3 Seasons",
    badge: "EMMY WINNER",
    trailerNote: "Official FX Trailer • HD",
  },
  "cnm-08": {
    tagline: "A new age of legendary Norse warriors and epic voyages.",
    synopsis:
      "A century after the first Vikings, legendary explorer Leif Eriksson, his fearless sister Freydis, and Prince Harald Sigurdsson enter a fierce conflict with the English kingdom.",
    cast: [
      "Sam Corlett (Leif Eriksson)",
      "Frida Gustavsson (Freydis Eriksdotter)",
      "Leo Suter (Harald Sigurdsson)",
    ],
    duration: "3 Seasons",
    badge: "EPIC SAGA",
    trailerNote: "Official Netflix Trailer • 4K",
  },
  "cnm-10": {
    tagline: "A street mercenary fights to survive in the tech-obsessed Night City.",
    synopsis:
      "After losing everything in a futuristic cyberpunk city, street kid David Martinez gets a military-grade cybernetic implant and becomes an outlaw mercenary known as an Edgerunner.",
    cast: [
      "Kenn / Zach Aguilar (David Martinez)",
      "Aoi Yuki / Emi Lo (Lucy)",
      "Hiroki Tochi / Matthew Mercer (Maine)",
    ],
    duration: "1 Season",
    badge: "ANIME",
    trailerNote: "Official Studio Trigger Trailer • 4K",
  },
  "cnm-11": {
    tagline: "A boy takes up his sword to save his sister from a demon's curse.",
    synopsis:
      "In Japan's Taisho era, kindhearted Tanjiro Kamado joins the Demon Slayer Corps after demons slaughter his family and turn his only surviving sister, Nezuko, into one of their own.",
    cast: [
      "Natsuki Hanae / Zach Aguilar (Tanjiro Kamado)",
      "Akari Kito / Abby Trott (Nezuko Kamado)",
      "Hiro Shimono / Aleks Le (Zenitsu Agatsuma)",
      "Yoshitsugu Matsuoka / Bryce Papenbrook (Inosuke Hashibira)",
    ],
    duration: "4 Seasons",
    badge: "ANIME",
    trailerNote: "Official Aniplex Trailer • 4K",
  },
  "cnm-12": {
    tagline: "From the weakest hunter to humanity's one hope for survival.",
    synopsis:
      "After gates to monster-filled dimensions appear around the world, low-ranked hunter Sung Jinwoo survives a deadly trial in a hidden dungeon and gains a mysterious System that lets him grow stronger.",
    cast: [
      "Taito Ban / Aleks Le (Sung Jinwoo)",
      "Reina Ueda / Michelle Rojas (Cha Hae-In)",
      "Genta Nakamura / Justin Briner (Yoo Jinho)",
    ],
    duration: "2 Seasons",
    badge: "ANIME",
    trailerNote: "Official Crunchyroll Trailer • 4K",
  },
  "cnm-13": {
    tagline:
      "Born without magic, one boy refuses to give up on becoming the Wizard King.",
    synopsis:
      "In a world where magic is everything, Asta, who was born without it, and his gifted foster brother Yuno compete to become the Wizard King, the Clover Kingdom's greatest mage.",
    cast: [
      "Gakuto Kajiwara / Dallas Reid (Asta)",
      "Nobunaga Shimazaki / Micah Solusod (Yuno)",
      "Junichi Suwabe / Christopher Sabat (Yami Sukehiro)",
      "Kana Yuuki / Jill Harris (Noelle Silva)",
    ],
    duration: "4 Seasons",
    badge: "ANIME",
    trailerNote: "Official Crunchyroll Trailer • HD",
  },
  "cnm-14": {
    tagline:
      "An unexpected friendship between a traditional dollmaker and a cosplay fan.",
    synopsis:
      "Quiet Wakana Gojo loves making hina doll costumes but keeps to himself. When outgoing classmate Marin Kitagawa asks him to create a cosplay outfit, a warm and lively friendship begins.",
    cast: [
      "Hina Suguta / AmaLee (Marin Kitagawa)",
      "Shoya Ishige / Paul Dateh (Wakana Gojo)",
      "Atsumi Tanezaki / Risa Mei (Sajuna Inui)",
    ],
    duration: "1 Season",
    badge: "ANIME",
    trailerNote: "Official Aniplex Trailer • HD",
  },
  "cnm-15": {
    tagline:
      "A dark battle begins when a high schooler swallows a finger of the King of Curses.",
    synopsis:
      "To save his friends, Yuji Itadori swallows a finger belonging to the ancient curse Ryomen Sukuna. He enrolls at a jujutsu school to control the demon inside him and fight other curses.",
    cast: [
      "Junya Enoki / Adam McArthur (Yuji Itadori)",
      "Yuma Uchida / Robbie Daymond (Megumi Fushiguro)",
      "Yuichi Nakamura / Kaiji Tang (Satoru Gojo)",
    ],
    duration: "2 Seasons",
    badge: "ANIME",
    trailerNote: "Official TOHO Animation Trailer • 4K",
  },
};

// ============================================================================
// 2. МОНГОЛ ХЭЛНИЙ BADGE ОРЧИЛГАЛУУД
// ============================================================================
const MONGOLIAN_BADGES: Record<string, string> = {
  ANIME: "АНИМЭ",
  "IMAX MASTERPIECE": "IMAX ШИЛДЭГ БҮТЭЭЛ",
  "SCI-FI THRILLER": "ШИНЖЛЭХ УХААНЫ ТРИЛЛЕР",
  "SCI-FI CLASSIC": "ШИНЖЛЭХ УХААНЫ СОНГОДОГ",
  "TOP THRILLER": "ШИЛДЭГ ТРИЛЛЕР",
  "EMMY WINNER": "ЭММИ ШАГНАЛТ",
  "EPIC SAGA": "ТУУЛЬСЫН ДОМОГ",
  "OSCAR WINNER": "ОСКАРЫН ШАГНАЛТ",
};

// ============================================================================
// 3. МОНГОЛ ХЭЛНИЙ DURATION (хүчин зүгээр)
// ============================================================================
const MONGOLIAN_DURATION: Record<string, string> = {
  "cnm-01": "2 цаг 46 мин",
  "cnm-16": "1 цаг 49 мин",
  "cnm-02": "2 цаг 49 мин",
  "cnm-04": "2 цаг 29 мин",
  "cnm-05": "3 цаг",
  "cnm-07": "2 цаг 44 мин",
};

/**
 * localizeMediaItem - Media item-г сонгосон хэл рүү орчуулна
 *
 * @param item - Media item
 * @param language - "mn" эсвэл "en"
 * @returns Орчуулсан Media item
 */
export function localizeMediaItem(item: MediaItem, language: "mn" | "en"): MediaItem {
  if (language === "en") {
    const translated = ENGLISH_MEDIA[item.id];
    return translated
      ? { ...item, ...translated, posterAlt: item.title }
      : { ...item, posterAlt: item.title };
  }

  return {
    ...item,
    badge: MONGOLIAN_BADGES[item.badge || ""] || item.badge,
    duration: MONGOLIAN_DURATION[item.id] || item.duration.replace("Seasons", "улирал").replace("Season", "улирал"),
    trailerNote: item.type === "Movie" ? "Албан ёсны трейлер" : "Албан ёсны цувралын трейлер",
    posterAlt: item.title,
  };
}
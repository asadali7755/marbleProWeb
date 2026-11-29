export const PHONE_DISPLAY = "054 556 77 99";
export const PHONE_TEL = "+971545567799";
export const EMAIL = "marbleprodxb@gmail.com";
export const WA_LINK = `https://wa.me/${PHONE_TEL.replace("+", "")}`;

// Must match the live Google Business Profile ("Marble polishing and
// crystallization services", Muwaileh, Sharjah). Update when it changes.
export const GOOGLE_RATING = "3.9";
export const GOOGLE_REVIEW_COUNT = 11;

export interface Emirate {
  slug: string;
  name: string;
  tagline: string;
  ar: string;
}

export const EMIRATES: Emirate[] = [
  { slug: "dubai",          name: "Dubai",          tagline: "Marble Polishing Dubai",      ar: "دبي" },
  { slug: "abu-dhabi",      name: "Abu Dhabi",      tagline: "Capital-grade stone care",    ar: "أبوظبي" },
  { slug: "sharjah",        name: "Sharjah",        tagline: "Heritage marble experts",     ar: "الشارقة" },
  { slug: "ajman",          name: "Ajman",          tagline: "Coastal villas & retail",     ar: "عجمان" },
  { slug: "ras-al-khaimah", name: "Ras Al Khaimah", tagline: "Mountain-villa restoration",  ar: "رأس الخيمة" },
  { slug: "umm-al-quwain",  name: "Umm Al Quwain",  tagline: "Lagoon-side service",         ar: "أم القيوين" },
  { slug: "fujairah",       name: "Fujairah",       tagline: "East-coast marble polishing", ar: "الفجيرة" },
];

// Real MarblePro project photos behind each emirate banner (tinted by CITY_GRAD).
export const CITY_IMG: Record<string, string> = {
  "dubai":           "/images/projects/decorative-marble-medallion-dubai-1.webp",
  "abu-dhabi":       "/images/projects/polished-marble-floor-dubai-2.webp",
  "sharjah":         "/images/projects/polished-marble-floor-dubai-4.webp",
  "ajman":           "/images/projects/polished-marble-floor-dubai-5.webp",
  "ras-al-khaimah":  "/images/projects/polished-marble-floor-dubai-7.webp",
  "umm-al-quwain":   "/images/projects/polished-marble-floor-dubai-8.webp",
  "fujairah":        "/images/projects/polished-marble-floor-dubai-9.webp",
  "dibba":           "/images/locations/dibba-government-building-uae.webp",
  "al-wasl":         "/images/projects/polished-marble-floor-dubai-3.webp",
};

export const CITY_GRAD: Record<string, string> = {
  "dubai":           "linear-gradient(135deg, #1c2c4b 0%, #3a4a6b 50%, #5b6c8e 100%)",
  "abu-dhabi":       "linear-gradient(135deg, #2d2a3a 0%, #4a4658 50%, #6e6779 100%)",
  "sharjah":         "linear-gradient(135deg, #4a2c1c 0%, #6b4a3a 50%, #8e6c5b 100%)",
  "ajman":           "linear-gradient(135deg, #1c4b4a 0%, #3a6b6a 50%, #5b8e8c 100%)",
  "ras-al-khaimah":  "linear-gradient(135deg, #4b3a1c 0%, #6b553a 50%, #8e745b 100%)",
  "umm-al-quwain":   "linear-gradient(135deg, #1c3a4b 0%, #3a556b 50%, #5b768e 100%)",
  "fujairah":        "linear-gradient(135deg, #3a1c1c 0%, #553a3a 50%, #745b5b 100%)",
  "dibba":           "linear-gradient(135deg, #1c3a2f 0%, #3a5c4e 50%, #5b8072 100%)",
  "al-wasl":         "linear-gradient(135deg, #1c2c4b 0%, #34506b 50%, #5b7a8e 100%)",
};

export interface Service {
  num: string;
  slug: string;
  name: string;
  short: string;
}

export const SERVICES: Service[] = [
  { num: "01", slug: "travertine-polishing-dubai",       name: "Travertine Polishing",      short: "Void filling, lippage grinding & crystallization — UAE's most-used stone." },
  { num: "02", slug: "onyx-marble-polishing-dubai",      name: "Onyx Polishing",            short: "Ultra-fine grit sequence — translucency preserved, backlit panels restored." },
  { num: "03", slug: "crema-marfil-polishing-dubai",     name: "Crema Marfil Polishing",    short: "UAE's most installed marble — etch reversal, tone correction & sealing." },
  { num: "04", slug: "calacatta-marble-polishing-dubai", name: "Calacatta Polishing",       short: "Italy's finest — pure white tone restored, bold veins untouched." },
  { num: "05", slug: "emperador-marble-polishing-dubai", name: "Emperador Polishing",       short: "Rich chocolate tones revived, high-gloss finish, wet-area marine seal." },
  { num: "06", slug: "marble-polishing-dubai",           name: "Marble Polishing",          short: "Diamond polishing for honed, etched & dull marble — restores deep gloss." },
  { num: "07", slug: "marble-floor-restoration",         name: "Floor Restoration",         short: "Lippage removal, crack & chip repair, full grind-down & re-polish." },
  { num: "08", slug: "marble-countertop-polishing",      name: "Countertop Polishing",      short: "Kitchen & bathroom marble, granite & quartz countertops." },
  { num: "09", slug: "terrazzo-polishing-dubai",         name: "Terrazzo Polishing",        short: "Vintage terrazzo restored to mirror finish using diamond pads." },
  { num: "10", slug: "granite-polishing",                name: "Granite Polishing",         short: "Slip-safe granite gloss for villas, hotels & retail floors." },
  { num: "11", slug: "quartz-polishing",                 name: "Quartz Polishing",          short: "Engineered quartz buff & sealant — no etching, food-safe finishes." },
  { num: "12", slug: "corian-countertop-polishing",      name: "Corian Countertop Care",    short: "Hand-polished Corian seam repair, scratch removal & matte/gloss buff." },
  { num: "13", slug: "yellow-stain-removing",            name: "Yellow Stain Removal",     short: "Deep-set yellowing, rust, watermarks & efflorescence — chemically lifted." },
  { num: "14", slug: "kitchen-top-polishing",            name: "Kitchen Top Polishing",     short: "Sealing & polishing for daily-use kitchen surfaces. Oil-resistant." },
  { num: "15", slug: "crystallization-sealing",          name: "Crystallization & Sealing", short: "Permanent shine via crystallizers — extends life of the stone." },
  { num: "16", slug: "floor-polishing-dubai",            name: "Floor Polishing Dubai",     short: "Marble, granite, terrazzo and travertine floors polished across Dubai." },
  { num: "17", slug: "marble-scratch-repair-dubai",      name: "Marble Scratch & Crack Repair", short: "Scratches, cracks, chips and etch marks repaired and blended into the stone." },
  { num: "18", slug: "marble-grinding-dubai",            name: "Marble Grinding",           short: "Diamond grinding for uneven tiles, lippage and deep scratches." },
  { num: "19", slug: "commercial-floor-polishing-dubai", name: "Commercial Floor Polishing", short: "Stone floors in hotels, offices and retail spaces, with night and weekend work." },
  { num: "20", slug: "marble-cleaning-dubai",            name: "Marble Cleaning",           short: "Stone-safe cleaning for marble floors, stairs, bathrooms and kitchen tops." },
  { num: "21", slug: "tile-polishing-dubai",              name: "Tile Polishing",            short: "Porcelain, ceramic and stone tile floors cleaned and polished, with grout cleaning." },
  { num: "22", slug: "marble-stairs-polishing-dubai", name: "Marble Stairs Polishing", short: "Treads, risers and landings polished, with chipped edges repaired." },
  { num: "23", slug: "marble-table-polishing-dubai", name: "Marble Table Polishing", short: "Rings and scratches removed from dining, coffee and console tables." },
  { num: "24", slug: "grout-joint-repair-dubai", name: "Grout & Joint Repair", short: "Dark or broken joints cleaned, filled and colour-matched." },
  { num: "25", slug: "limestone-polishing-dubai", name: "Limestone Polishing", short: "Soft stone cleaned, honed or polished, and sealed." },
  { num: "26", slug: "mosaic-floor-polishing-dubai", name: "Mosaic Floor Polishing", short: "Stone patterns, borders and inlays cleaned and polished." },
];

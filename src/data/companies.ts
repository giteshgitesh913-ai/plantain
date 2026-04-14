import type { Company, Review } from "@/types/database";

export const COMPANIES: Company[] = [
  // Valley of Flowers
  {
    id: "india-hikes-vof",
    spotSlug: "valley-of-flowers",
    name: "IndiaHikes",
    priceInr: 12500,
    durationDays: 6,
    rating: 4.8,
    reviewsCount: 1243,
    highlights: ["Expert guides", "Green trails", "Safe camping"],
  },
  {
    id: "trekup-india-vof",
    spotSlug: "valley-of-flowers",
    name: "TrekUp India",
    priceInr: 10800,
    durationDays: 6,
    rating: 4.6,
    reviewsCount: 812,
    highlights: ["Budget-friendly", "Small groups"],
  },
  {
    id: "bikat-vof",
    spotSlug: "valley-of-flowers",
    name: "Bikat Adventures",
    priceInr: 13800,
    durationDays: 7,
    rating: 4.7,
    reviewsCount: 605,
    highlights: ["Acclimatisation built-in", "Certified leaders"],
  },

  // Roopkund
  {
    id: "india-hikes-roopkund",
    spotSlug: "roopkund",
    name: "IndiaHikes",
    priceInr: 14500,
    durationDays: 8,
    rating: 4.7,
    reviewsCount: 920,
    highlights: ["Altitude support", "Ethical camping"],
  },
  {
    id: "trek-the-himalayas-roopkund",
    spotSlug: "roopkund",
    name: "Trek The Himalayas",
    priceInr: 13200,
    durationDays: 8,
    rating: 4.5,
    reviewsCount: 540,
    highlights: ["Veteran team", "Photography-friendly"],
  },

  // Kedarkantha
  {
    id: "india-hikes-kedarkantha",
    spotSlug: "kedarkantha",
    name: "IndiaHikes",
    priceInr: 9500,
    durationDays: 6,
    rating: 4.9,
    reviewsCount: 2100,
    highlights: ["Winter gear provided", "Best summit rate"],
  },
  {
    id: "trekup-kedarkantha",
    spotSlug: "kedarkantha",
    name: "TrekUp India",
    priceInr: 8500,
    durationDays: 6,
    rating: 4.6,
    reviewsCount: 1520,
    highlights: ["Pick-up from Dehradun", "Budget"],
  },

  // Neer Garh
  {
    id: "rishikesh-trails-neer",
    spotSlug: "neelkanth-falls",
    name: "Rishikesh Trails",
    priceInr: 600,
    durationDays: 1,
    rating: 4.4,
    reviewsCount: 210,
    highlights: ["Local guide", "Half-day"],
  },

  // Hampta Pass
  {
    id: "bikat-hampta",
    spotSlug: "hampta-pass",
    name: "Bikat Adventures",
    priceInr: 11800,
    durationDays: 5,
    rating: 4.7,
    reviewsCount: 720,
    highlights: ["Chandratal add-on", "Crossover experience"],
  },
  {
    id: "india-hikes-hampta",
    spotSlug: "hampta-pass",
    name: "IndiaHikes",
    priceInr: 12500,
    durationDays: 5,
    rating: 4.8,
    reviewsCount: 1340,
    highlights: ["River crossing briefing", "Pro guides"],
  },

  // Triund
  {
    id: "himalayan-pathfinders-triund",
    spotSlug: "triund",
    name: "Himalayan Pathfinders",
    priceInr: 1800,
    durationDays: 2,
    rating: 4.5,
    reviewsCount: 430,
    highlights: ["Overnight camp", "Bonfire"],
  },
  {
    id: "trekup-triund",
    spotSlug: "triund",
    name: "TrekUp India",
    priceInr: 1600,
    durationDays: 2,
    rating: 4.4,
    reviewsCount: 310,
    highlights: ["Weekend-friendly", "Solo travelers"],
  },

  // Chandratal
  {
    id: "spiti-spiral-chandra",
    spotSlug: "chandratal",
    name: "Spiti Spiral",
    priceInr: 15800,
    durationDays: 5,
    rating: 4.6,
    reviewsCount: 380,
    highlights: ["4x4 ride", "Camping under stars"],
  },

  // Goechala
  {
    id: "india-hikes-goechala",
    spotSlug: "goechala",
    name: "IndiaHikes",
    priceInr: 18500,
    durationDays: 10,
    rating: 4.8,
    reviewsCount: 560,
    highlights: ["Dzongri ridge stay", "Sunrise view of Kanchenjunga"],
  },
  {
    id: "sikkim-trails-goechala",
    spotSlug: "goechala",
    name: "Sikkim Trails Co.",
    priceInr: 17200,
    durationDays: 10,
    rating: 4.6,
    reviewsCount: 240,
    highlights: ["Local Sherpas", "Small groups"],
  },

  // Tsomgo
  {
    id: "gangtok-getaways-tsomgo",
    spotSlug: "tsomgo-lake",
    name: "Gangtok Getaways",
    priceInr: 2200,
    durationDays: 1,
    rating: 4.3,
    reviewsCount: 320,
    highlights: ["Day trip", "Yak ride optional"],
  },

  // Dzongri
  {
    id: "sikkim-trails-dzongri",
    spotSlug: "dzongri",
    name: "Sikkim Trails Co.",
    priceInr: 11500,
    durationDays: 6,
    rating: 4.5,
    reviewsCount: 180,
    highlights: ["Meadow camp", "Kanchenjunga photo point"],
  },

  // Athirappilly
  {
    id: "kerala-routes-athirappilly",
    spotSlug: "athirappilly",
    name: "Kerala Routes",
    priceInr: 1500,
    durationDays: 1,
    rating: 4.4,
    reviewsCount: 510,
    highlights: ["Private cab", "Sholayar viewpoint"],
  },

  // Chembra
  {
    id: "wayanad-wild-chembra",
    spotSlug: "chembra-peak",
    name: "Wayanad Wild",
    priceInr: 2400,
    durationDays: 1,
    rating: 4.5,
    reviewsCount: 290,
    highlights: ["Permit handled", "Heart lake halt"],
  },

  // Meesapulimala
  {
    id: "munnar-mountains-meesa",
    spotSlug: "meesapulimala",
    name: "Munnar Mountains",
    priceInr: 3800,
    durationDays: 2,
    rating: 4.6,
    reviewsCount: 410,
    highlights: ["Rhodo Valley camp", "Tea estate breakfast"],
  },
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    companyId: "india-hikes-vof",
    author: "Anvi K.",
    rating: 5,
    text: "Magical. The guides knew every flower by name.",
    date: "2025-08-12",
  },
  {
    id: "r2",
    companyId: "india-hikes-vof",
    author: "Rohit B.",
    rating: 5,
    text: "Safety was top-notch. Worth every rupee.",
    date: "2025-07-30",
  },
  {
    id: "r3",
    companyId: "india-hikes-kedarkantha",
    author: "Sonal T.",
    rating: 5,
    text: "Summit in fresh snow — unreal experience.",
    date: "2025-01-11",
  },
  {
    id: "r4",
    companyId: "bikat-hampta",
    author: "Vikram S.",
    rating: 4,
    text: "Tough but rewarding. Chandratal was the cherry on top.",
    date: "2025-07-02",
  },
  {
    id: "r5",
    companyId: "india-hikes-goechala",
    author: "Meera P.",
    rating: 5,
    text: "Saw Kanchenjunga from 3 m away — tears in my eyes.",
    date: "2025-10-18",
  },
  {
    id: "r6",
    companyId: "kerala-routes-athirappilly",
    author: "Joseph M.",
    rating: 4,
    text: "Monsoon made the falls roar. Guide knew the best spots.",
    date: "2025-07-20",
  },
];

export const getCompaniesForSpot = (spotSlug: string): Company[] =>
  COMPANIES.filter((c) => c.spotSlug === spotSlug).sort(
    (a, b) => b.rating - a.rating
  );

export const getReviewsForCompany = (companyId: string): Review[] =>
  REVIEWS.filter((r) => r.companyId === companyId);

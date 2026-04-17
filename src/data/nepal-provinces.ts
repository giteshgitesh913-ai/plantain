import type { State } from "@/types/database";

const HERO_MOUNTAIN =
  "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&q=70";
const HERO_HILLS =
  "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&q=70";
const HERO_FOREST =
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=70";

export const NEPAL_PROVINCES: State[] = [
  {
    slug: "koshi",
    name: "Koshi Province",
    tagline:
      "The Everest province — Sagarmatha, Kanchenjunga, Makalu and Cho Oyu all in one state.",
    center: [27.2, 87.3],
    zoom: 8,
    heroImage: HERO_MOUNTAIN,
    terrain: "Eastern Himalaya",
  },
  {
    slug: "madhesh",
    name: "Madhesh Province",
    tagline:
      "The sal-forested Terai — Janaki temples, Koshi flyway and the Gangetic plains of Nepal.",
    center: [26.8, 86.0],
    zoom: 9,
    heroImage: HERO_FOREST,
    terrain: "Terai Plains",
  },
  {
    slug: "bagmati",
    name: "Bagmati Province",
    tagline:
      "Kathmandu Valley and Langtang — the heart of Nepal's culture, with Gosaikunda's sacred lakes.",
    center: [27.9, 85.5],
    zoom: 8,
    heroImage: HERO_MOUNTAIN,
    terrain: "Central Himalaya",
  },
  {
    slug: "gandaki",
    name: "Gandaki Province",
    tagline:
      "Annapurna, Manaslu, Dhaulagiri and Pokhara's lakes — the trekking capital of the world.",
    center: [28.5, 84.0],
    zoom: 8,
    heroImage: HERO_MOUNTAIN,
    terrain: "Annapurna & Manaslu",
  },
  {
    slug: "lumbini",
    name: "Lumbini Province",
    tagline:
      "Birthplace of the Buddha — sal forests, Bardiya tigers and the pilgrim circuit.",
    center: [27.7, 82.8],
    zoom: 8,
    heroImage: HERO_FOREST,
    terrain: "Siwalik & Terai",
  },
  {
    slug: "karnali",
    name: "Karnali Province",
    tagline:
      "Rara, Shey Phoksundo and Dolpo — Nepal's remote trans-Himalayan lake country.",
    center: [29.5, 82.5],
    zoom: 8,
    heroImage: HERO_MOUNTAIN,
    terrain: "Trans-Himalaya",
  },
  {
    slug: "sudurpashchim",
    name: "Sudurpashchim Province",
    tagline:
      "Api, Saipal and the Khaptad meadows — the untrodden far-western Himalaya.",
    center: [29.5, 80.8],
    zoom: 8,
    heroImage: HERO_HILLS,
    terrain: "Far-Western Himalaya",
  },
];

export const getNepalProvince = (slug: string): State | undefined =>
  NEPAL_PROVINCES.find((p) => p.slug === slug);

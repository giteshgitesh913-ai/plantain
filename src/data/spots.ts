import type { Spot } from "@/types/database";

export const SPOTS: Spot[] = [
  // ───────── Uttarakhand ─────────
  {
    slug: "valley-of-flowers",
    stateSlug: "uttarakhand",
    name: "Valley of Flowers",
    kind: "trek",
    coords: [30.7276, 79.6053],
    altitudeMeters: 3658,
    difficulty: "Moderate",
    bestMonths: ["Jul", "Aug", "Sep"],
    description:
      "A UNESCO World Heritage Site bursting with over 500 species of wildflowers in monsoon, tucked in the Bhyundar Valley.",
    photos: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=70",
    ],
    transport: {
      airport: "Jolly Grant, Dehradun (295 km)",
      railway: "Rishikesh (273 km)",
      road: "Drive to Govindghat, then 13 km trek via Ghangaria",
    },
  },
  {
    slug: "roopkund",
    stateSlug: "uttarakhand",
    name: "Roopkund Lake",
    kind: "lake",
    coords: [30.2619, 79.7314],
    altitudeMeters: 5029,
    difficulty: "Challenging",
    bestMonths: ["May", "Jun", "Sep", "Oct"],
    description:
      "The mysterious skeleton lake — a glacial tarn below Trishul, framed by snow and folklore.",
    photos: [
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=900&q=70",
    ],
    transport: {
      airport: "Pantnagar (265 km)",
      railway: "Kathgodam (217 km)",
      road: "Road to Lohajung, trek begins from Wan village",
    },
  },
  {
    slug: "kedarkantha",
    stateSlug: "uttarakhand",
    name: "Kedarkantha Peak",
    kind: "mountain",
    coords: [31.0264, 78.1852],
    altitudeMeters: 3810,
    difficulty: "Moderate",
    bestMonths: ["Dec", "Jan", "Feb", "Mar"],
    description:
      "A beloved winter summit above the Sankri range — snow campsites under a dome of stars.",
    photos: [
      "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=900&q=70",
    ],
    transport: {
      airport: "Jolly Grant, Dehradun (220 km)",
      railway: "Dehradun (200 km)",
      road: "Taxi to Sankri, trailhead starts at the village",
    },
  },
  {
    slug: "neelkanth-falls",
    stateSlug: "uttarakhand",
    name: "Neer Garh Waterfall",
    kind: "waterfall",
    coords: [30.1234, 78.3167],
    difficulty: "Easy",
    bestMonths: ["Feb", "Mar", "Oct", "Nov"],
    description:
      "A cascading two-tier waterfall near Rishikesh — a gentle jungle walk ending in a cold mountain pool.",
    photos: [
      "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?w=900&q=70",
    ],
    transport: {
      airport: "Jolly Grant, Dehradun (31 km)",
      railway: "Rishikesh (9 km)",
      road: "Rishikesh–Badrinath Highway, short walk from NH-58",
    },
  },

  // ───────── Himachal Pradesh ─────────
  {
    slug: "hampta-pass",
    stateSlug: "himachal-pradesh",
    name: "Hampta Pass",
    kind: "pass",
    coords: [32.2512, 77.377],
    altitudeMeters: 4270,
    difficulty: "Moderate",
    bestMonths: ["Jun", "Jul", "Aug", "Sep"],
    description:
      "A dramatic crossover from green Kullu to the arid moonscapes of Spiti — waterfalls, glaciers, and Chandratal at the end.",
    photos: [
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=900&q=70",
    ],
    transport: {
      airport: "Bhuntar (50 km)",
      railway: "Joginder Nagar (165 km)",
      road: "Manali — road to Jobra, trek begins there",
    },
  },
  {
    slug: "triund",
    stateSlug: "himachal-pradesh",
    name: "Triund Ridge",
    kind: "hike",
    coords: [32.2764, 76.3353],
    altitudeMeters: 2828,
    difficulty: "Easy",
    bestMonths: ["Mar", "Apr", "May", "Oct"],
    description:
      "A short hike above McLeod Ganj onto a grassy ridge with Dhauladhar peaks filling the horizon.",
    photos: [
      "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=900&q=70",
    ],
    transport: {
      airport: "Gaggal, Dharamshala (20 km)",
      railway: "Pathankot (85 km)",
      road: "Taxi to McLeod Ganj, trek from Galu Devi Temple",
    },
  },
  {
    slug: "chandratal",
    stateSlug: "himachal-pradesh",
    name: "Chandratal Lake",
    kind: "lake",
    coords: [32.4734, 77.6147],
    altitudeMeters: 4300,
    difficulty: "Moderate",
    bestMonths: ["Jun", "Jul", "Aug", "Sep"],
    description:
      "The crescent-shaped moon lake — a turquoise gem high in Spiti Valley, camp under the Milky Way.",
    photos: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=70",
    ],
    transport: {
      airport: "Bhuntar (200 km)",
      railway: "Chandigarh (460 km)",
      road: "Via Rohtang–Kunzum pass, jeep road to base camp",
    },
  },

  // ───────── Sikkim ─────────
  {
    slug: "goechala",
    stateSlug: "sikkim",
    name: "Goechala Trek",
    kind: "trek",
    coords: [27.4667, 88.15],
    altitudeMeters: 4940,
    difficulty: "Challenging",
    bestMonths: ["Apr", "May", "Oct", "Nov"],
    description:
      "A nose-to-nose view of Kangchenjunga at sunrise from Dzongri and Goechala — rhododendron forests below, ice giants above.",
    photos: [
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=900&q=70",
    ],
    transport: {
      airport: "Bagdogra (160 km)",
      railway: "New Jalpaiguri (150 km)",
      road: "Drive to Yuksom — trailhead for the trek",
    },
  },
  {
    slug: "tsomgo-lake",
    stateSlug: "sikkim",
    name: "Tsomgo Lake",
    kind: "lake",
    coords: [27.3739, 88.7594],
    altitudeMeters: 3753,
    difficulty: "Easy",
    bestMonths: ["Mar", "Apr", "May", "Oct"],
    description:
      "A high-altitude glacial lake that changes colour with the seasons, just an hour from Gangtok.",
    photos: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=70",
    ],
    transport: {
      airport: "Pakyong (60 km)",
      railway: "New Jalpaiguri (150 km)",
      road: "Drive from Gangtok via JN Road",
    },
  },
  {
    slug: "dzongri",
    stateSlug: "sikkim",
    name: "Dzongri Pass",
    kind: "pass",
    coords: [27.4, 88.2],
    altitudeMeters: 4200,
    difficulty: "Moderate",
    bestMonths: ["Apr", "May", "Oct", "Nov"],
    description:
      "A meadow plateau between forests and glaciers, the gateway to Goechala and some of the best Kangchenjunga views.",
    photos: [
      "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=900&q=70",
    ],
    transport: {
      airport: "Bagdogra (160 km)",
      railway: "New Jalpaiguri (150 km)",
      road: "Via Yuksom — included in the Goechala trail",
    },
  },

  // ───────── Kerala ─────────
  {
    slug: "athirappilly",
    stateSlug: "kerala",
    name: "Athirappilly Falls",
    kind: "waterfall",
    coords: [10.2852, 76.5693],
    difficulty: "Easy",
    bestMonths: ["Jun", "Jul", "Aug", "Sep"],
    description:
      "Kerala's Niagara — a 24 m curtain of monsoon water thundering through the Sholayar forest.",
    photos: [
      "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?w=900&q=70",
    ],
    transport: {
      airport: "Cochin (55 km)",
      railway: "Chalakudy (30 km)",
      road: "NH-544 to Chalakudy, then state highway",
    },
  },
  {
    slug: "chembra-peak",
    stateSlug: "kerala",
    name: "Chembra Peak",
    kind: "mountain",
    coords: [11.5179, 76.0754],
    altitudeMeters: 2100,
    difficulty: "Moderate",
    bestMonths: ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb"],
    description:
      "Wayanad's tallest peak, famous for its heart-shaped lake halfway up the trail.",
    photos: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900&q=70",
    ],
    transport: {
      airport: "Calicut (98 km)",
      railway: "Kozhikode (86 km)",
      road: "Meppadi — Forest Dept. entry point",
    },
  },
  {
    slug: "meesapulimala",
    stateSlug: "kerala",
    name: "Meesapulimala",
    kind: "trek",
    coords: [10.1516, 77.2237],
    altitudeMeters: 2640,
    difficulty: "Moderate",
    bestMonths: ["Sep", "Oct", "Nov", "Jan", "Feb"],
    description:
      "The second highest peak in South India — shola forests, Rhodo Valley, and rolling tea estates below.",
    photos: [
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=900&q=70",
    ],
    transport: {
      airport: "Madurai (150 km)",
      railway: "Aluva (153 km)",
      road: "Munnar — trail begins at Rhodo Valley base camp",
    },
  },
];

export const getSpotsByState = (stateSlug: string): Spot[] =>
  SPOTS.filter((s) => s.stateSlug === stateSlug);

export const getSpot = (stateSlug: string, slug: string): Spot | undefined =>
  SPOTS.find((s) => s.stateSlug === stateSlug && s.slug === slug);

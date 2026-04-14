export type LandformKind =
  | "waterfall"
  | "lake"
  | "pass"
  | "mountain"
  | "himalaya"
  | "trek"
  | "hike";

export type State = {
  slug: string;
  name: string;
  tagline: string;
  center: [number, number];
  zoom: number;
  heroImage: string;
  terrain: string;
};

export type Spot = {
  slug: string;
  stateSlug: string;
  name: string;
  kind: LandformKind;
  coords: [number, number];
  altitudeMeters?: number;
  difficulty: "Easy" | "Moderate" | "Challenging" | "Expert";
  bestMonths: string[];
  description: string;
  photos: string[];
  transport: {
    airport?: string;
    railway?: string;
    road?: string;
  };
};

export type Company = {
  id: string;
  spotSlug: string;
  name: string;
  priceInr: number;
  durationDays: number;
  rating: number;
  reviewsCount: number;
  highlights: string[];
};

export type Review = {
  id: string;
  companyId: string;
  author: string;
  rating: number;
  text: string;
  date: string;
};

export type TodoItem = {
  id: string;
  userId: string;
  spotSlug: string;
  stateSlug: string;
  completed: boolean;
  completedAt: string | null;
  photos: string[];
  note: string;
  createdAt: string;
};

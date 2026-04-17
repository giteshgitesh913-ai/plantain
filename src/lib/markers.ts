import type { Spot, State } from "@/types/database";
import { LANDFORM_META } from "@/lib/landforms";

export type TrekMarker = {
  id: string;
  coords: [number, number];
  title: string;
  subtitle?: string;
  color: string;
  href?: string;
};

export const stateMarker = (s: State): TrekMarker => ({
  id: s.slug,
  coords: s.center,
  title: s.name,
  subtitle: s.tagline,
  color: "#10b981",
  href: `/states/${s.slug}`,
});

export const spotMarker = (s: Spot, hrefBase = "/states"): TrekMarker => ({
  id: s.slug,
  coords: s.coords,
  title: s.name,
  subtitle: `${LANDFORM_META[s.kind].label.slice(0, -1)} · ${s.difficulty}`,
  color: LANDFORM_META[s.kind].color,
  href: `${hrefBase}/${s.stateSlug}/${s.slug}`,
});

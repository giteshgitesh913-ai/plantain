import { STATES } from "@/data/states";
import { NEPAL_PROVINCES } from "@/data/nepal-provinces";

export function slugifyStateName(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const validSlugs = new Set(STATES.map((s) => s.slug));

export function stateNameToSlug(name: string): string | null {
  const slug = slugifyStateName(name);
  return validSlugs.has(slug) ? slug : null;
}

const nepalProvinceSlugs = new Set(NEPAL_PROVINCES.map((p) => p.slug));

export function nepalProvinceNameToSlug(name: string): string | null {
  const slug = slugifyStateName(name);
  return nepalProvinceSlugs.has(slug) ? slug : null;
}

export const DISTRICT_GEOJSON: Record<string, string> = {
  "himachal-pradesh": "/geo/hp-districts.geojson",
  "uttar-pradesh": "/geo/up-districts.geojson",
  uttarakhand: "/geo/uk-districts.geojson",
  "jammu-and-kashmir": "/geo/jk-districts.geojson",
  ladakh: "/geo/ladakh-districts.geojson",
  meghalaya: "/geo/meghalaya-districts.geojson",
  "arunachal-pradesh": "/geo/arunachal-districts.geojson",
};

export const NEPAL_PROVINCES_GEOJSON = "/geo/nepal/nepal-provinces.geojson";

export const NEPAL_DISTRICT_GEOJSON: Record<string, string> = {
  koshi: "/geo/nepal/nepal-koshi-districts.geojson",
  madhesh: "/geo/nepal/nepal-madhesh-districts.geojson",
  bagmati: "/geo/nepal/nepal-bagmati-districts.geojson",
  gandaki: "/geo/nepal/nepal-gandaki-districts.geojson",
  lumbini: "/geo/nepal/nepal-lumbini-districts.geojson",
  karnali: "/geo/nepal/nepal-karnali-districts.geojson",
  sudurpashchim: "/geo/nepal/nepal-sudurpashchim-districts.geojson",
};

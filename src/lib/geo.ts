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
  "andhra-pradesh": "/geo/andhra-pradesh-districts.geojson",
  "arunachal-pradesh": "/geo/arunachal-districts.geojson",
  assam: "/geo/assam-districts.geojson",
  bihar: "/geo/bihar-districts.geojson",
  chhattisgarh: "/geo/chhattisgarh-districts.geojson",
  goa: "/geo/goa-districts.geojson",
  gujarat: "/geo/gujarat-districts.geojson",
  haryana: "/geo/haryana-districts.geojson",
  "himachal-pradesh": "/geo/hp-districts.geojson",
  "jammu-and-kashmir": "/geo/jk-districts.geojson",
  jharkhand: "/geo/jharkhand-districts.geojson",
  karnataka: "/geo/karnataka-districts.geojson",
  kerala: "/geo/kerala-districts.geojson",
  ladakh: "/geo/ladakh-districts.geojson",
  "madhya-pradesh": "/geo/madhya-pradesh-districts.geojson",
  maharashtra: "/geo/maharashtra-districts.geojson",
  manipur: "/geo/manipur-districts.geojson",
  meghalaya: "/geo/meghalaya-districts.geojson",
  mizoram: "/geo/mizoram-districts.geojson",
  nagaland: "/geo/nagaland-districts.geojson",
  odisha: "/geo/odisha-districts.geojson",
  punjab: "/geo/punjab-districts.geojson",
  rajasthan: "/geo/rajasthan-districts.geojson",
  sikkim: "/geo/sikkim-districts.geojson",
  "tamil-nadu": "/geo/tamil-nadu-districts.geojson",
  telangana: "/geo/telangana-districts.geojson",
  tripura: "/geo/tripura-districts.geojson",
  "uttar-pradesh": "/geo/up-districts.geojson",
  uttarakhand: "/geo/uk-districts.geojson",
  "west-bengal": "/geo/west-bengal-districts.geojson",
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

import type { LandformKind } from "@/types/database";

export const LANDFORM_META: Record<
  LandformKind,
  { label: string; color: string; ring: string; emoji: string }
> = {
  waterfall: {
    label: "Waterfalls",
    color: "#3b82f6",
    ring: "ring-blue-500/40",
    emoji: "💧",
  },
  lake: {
    label: "Lakes",
    color: "#1e3a8a",
    ring: "ring-indigo-700/40",
    emoji: "🪷",
  },
  pass: {
    label: "Passes",
    color: "#22c55e",
    ring: "ring-green-500/40",
    emoji: "⛰",
  },
  mountain: {
    label: "Mountains",
    color: "#92400e",
    ring: "ring-amber-800/40",
    emoji: "🏔",
  },
  himalaya: {
    label: "Himalayan Peaks",
    color: "#e5e7eb",
    ring: "ring-slate-200/40",
    emoji: "🗻",
  },
  trek: {
    label: "Treks",
    color: "#f59e0b",
    ring: "ring-amber-400/40",
    emoji: "🥾",
  },
  hike: {
    label: "Hikes",
    color: "#a3e635",
    ring: "ring-lime-400/40",
    emoji: "🚶",
  },
};

export const LANDFORM_ORDER: LandformKind[] = [
  "trek",
  "hike",
  "pass",
  "mountain",
  "himalaya",
  "lake",
  "waterfall",
];

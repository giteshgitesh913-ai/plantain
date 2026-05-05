"use client";

import { useEffect, useState } from "react";
import {
  X,
  Sparkles,
  Calendar,
  Users,
  Activity,
  Gauge,
  ChevronRight,
  ChevronLeft,
  Check,
  Star,
  Mountain,
  Footprints,
  Coffee,
  Plus,
  Lightbulb,
} from "lucide-react";
import type { Trek, Route, ItineraryStage } from "@/data/nepal-itineraries";

export type CustomPlan = {
  name: string;
  startDate: string;
  groupSize: "solo" | "2" | "3-4" | "5+";
  fitness: "light" | "standard" | "tough";
  pace: "rest-heavy" | "standard" | "push";
  baseRouteId: string;
  addons: string[];
  createdAt: string;
};

export type AddonOption = {
  id: string;
  label: string;
  blurb: string;
  /** afterStageDay: insert a synthetic stage AFTER this day in the base */
  afterStageDay: number;
  stageTemplate: Omit<ItineraryStage, "day">;
  /** Only available for these route ids; undefined = always */
  requiresRouteId?: string[];
};

const ABC_ADDONS: AddonOption[] = [
  {
    id: "extra-acclim-deurali",
    label: "Extra acclimatization at Deurali",
    blurb: "Add a buffer rest day before pushing to ABC — recommended if AMS-prone",
    afterStageDay: 6,
    stageTemplate: {
      from: "Deurali",
      to: "Deurali (rest)",
      toCoords: [28.5, 83.87],
      distanceKm: 0,
      hours: 2,
      altitudeMeters: 3230,
      kind: "rest",
      acclimatization: true,
      description:
        "A short walk to the avalanche-zone viewpoint and back. Sleep, hydrate, eat carbs and acclimatize before tomorrow's 900 m push to ABC.",
      landmarks: ["Avalanche viewpoint", "Deurali tea-houses"],
      tips: "Drink 4+ litres. Diamox helps but isn't a substitute for time at altitude.",
    },
  },
  {
    id: "poon-hill-sunrise-bonus",
    label: "Extra Poon Hill day",
    blurb: "Linger in Ghorepani and re-shoot the sunrise — local festival days are special",
    afterStageDay: 2,
    requiresRouteId: ["classic"],
    stageTemplate: {
      from: "Ghorepani",
      to: "Ghorepani (rest)",
      toCoords: [28.4, 83.7],
      distanceKm: 4,
      hours: 3,
      altitudeMeters: 2860,
      kind: "rest",
      description:
        "Short loop to the upper Ghorepani viewpoints and the Magar village walk — second Poon Hill sunrise tomorrow if weather is clear.",
      landmarks: ["Upper Ghorepani", "Magar settlement", "Forest viewpoint"],
    },
  },
  {
    id: "buffer-end",
    label: "Pokhara buffer day",
    blurb: "Recover with paragliding, Phewa Lake row-boat or a rest at Lakeside",
    afterStageDay: 99,
    stageTemplate: {
      from: "Pokhara",
      to: "Pokhara (rest)",
      toCoords: [28.2096, 83.9856],
      distanceKm: 0,
      hours: 0,
      altitudeMeters: 822,
      kind: "rest",
      description:
        "Recovery day — Sarangkot sunrise paragliding, Phewa Lake boat, World Peace Pagoda walk and the trekking-massage at Lakeside.",
      landmarks: ["Sarangkot paragliding", "Phewa Lake", "World Peace Pagoda", "Lakeside"],
    },
  },
];

const EBC_ADDONS: AddonOption[] = [
  {
    id: "extra-acclim-namche-2",
    label: "Second Namche rest day",
    blurb: "An extra day at 3,440 m for slower acclimatizers — Hillary School + Khunde",
    afterStageDay: 3,
    stageTemplate: {
      from: "Namche Bazaar",
      to: "Namche (extra rest)",
      toCoords: [27.8045, 86.7106],
      distanceKm: 5,
      hours: 4,
      altitudeMeters: 3550,
      kind: "rest",
      acclimatization: true,
      description:
        "Walk through Khumjung's monastery, see the Hillary School and Khunde clinic, then return to sleep at Namche.",
      landmarks: ["Khumjung", "Hillary School", "Khunde clinic", "Sherpa museum"],
      tips: "Caffeine and salt help — Namche bakery's apple pie is a local legend.",
    },
  },
  {
    id: "extra-acclim-dingboche-2",
    label: "Second Dingboche rest day",
    blurb: "Critical above 4,400 m — drop AMS risk substantially with one more night",
    afterStageDay: 6,
    stageTemplate: {
      from: "Dingboche",
      to: "Dingboche (extra rest)",
      toCoords: [27.893, 86.83],
      distanceKm: 6,
      hours: 4,
      altitudeMeters: 4500,
      kind: "rest",
      acclimatization: true,
      description:
        "Hike toward Chukhung glacier or up Pokalde slopes for the Lhotse-Island Peak view. Sleep low at Dingboche.",
      landmarks: ["Chukhung valley", "Lhotse view", "Imja Tse face"],
    },
  },
  {
    id: "buffer-lukla",
    label: "Lukla buffer day",
    blurb: "Cushion against Lukla flight cancellations on the way out",
    afterStageDay: 99,
    stageTemplate: {
      from: "Lukla",
      to: "Lukla (buffer)",
      toCoords: [27.6869, 86.7311],
      distanceKm: 0,
      hours: 0,
      altitudeMeters: 2860,
      kind: "rest",
      description:
        "If weather grounds Lukla flights, this day stops you from missing your KTM connection.",
      landmarks: ["Lukla airstrip", "Sherpa village walk"],
      tips: "Lukla flights cancel ~30% of fall mornings — buffer day is highly recommended.",
    },
  },
];

const MANASLU_ADDONS: AddonOption[] = [
  {
    id: "extra-acclim-samagaon-2",
    label: "Extra Samagaon rest",
    blurb: "Pungyen Gompa AND Manaslu BC viewpoint — split into two acclimatization days",
    afterStageDay: 8,
    requiresRouteId: ["classic"],
    stageTemplate: {
      from: "Samagaon",
      to: "Samagaon (extra rest)",
      toCoords: [28.6, 84.78],
      distanceKm: 8,
      hours: 5,
      altitudeMeters: 3800,
      kind: "rest",
      acclimatization: true,
      description:
        "Manaslu Base Camp viewpoint hike — the alternative side trip from yesterday's Pungyen Gompa.",
      landmarks: ["Manaslu Base Camp viewpoint", "Sama Gompa puja", "Birendra Tal"],
    },
  },
  {
    id: "buffer-ktm",
    label: "Kathmandu buffer day",
    blurb: "Recover after Larkya La with a Patan Durbar Square walk",
    afterStageDay: 99,
    stageTemplate: {
      from: "Kathmandu",
      to: "Kathmandu (rest)",
      toCoords: [27.7172, 85.324],
      distanceKm: 0,
      hours: 0,
      altitudeMeters: 1400,
      kind: "rest",
      description:
        "Patan Durbar Square, Boudhanath kora, Thamel souvenir shopping or just a long sauna at the hotel.",
      landmarks: ["Patan Durbar Square", "Boudhanath stupa", "Thamel"],
    },
  },
];

const ADDONS_BY_SLUG: Record<string, AddonOption[]> = {
  "annapurna-base-camp": ABC_ADDONS,
  "everest-base-camp": EBC_ADDONS,
  "manaslu-circuit": MANASLU_ADDONS,
};

/* ── plan generation ─────────────────────────────────────────── */

export function buildStagesFromCustomPlan(
  trek: Trek,
  plan: CustomPlan
): { route: Route; stages: ItineraryStage[]; addonStages: ItineraryStage[] } {
  const route =
    trek.routes.find((r) => r.id === plan.baseRouteId) ?? trek.routes[0];
  const addons = ADDONS_BY_SLUG[trek.spotSlug] ?? [];
  const chosen = addons.filter((a) => plan.addons.includes(a.id));

  // group addons by their afterStageDay
  const insertions = new Map<number, ItineraryStage[]>();
  chosen.forEach((a) => {
    const list = insertions.get(a.afterStageDay) ?? [];
    list.push({ day: 0, ...a.stageTemplate });
    insertions.set(a.afterStageDay, list);
  });

  const merged: ItineraryStage[] = [];
  route.stages.forEach((s) => {
    merged.push({ ...s });
    const ins = insertions.get(s.day);
    if (ins) ins.forEach((i) => merged.push({ ...i }));
  });
  // 99-marker (end of trek) appended last
  const tail = insertions.get(99);
  if (tail) tail.forEach((i) => merged.push({ ...i }));

  // renumber days
  const renumbered = merged.map((s, i) => ({ ...s, day: i + 1 }));
  const addonStages = renumbered.filter((s, i) => {
    // a stage is an addon if it doesn't appear by day in the base route at this position
    // simpler: it's an addon if its from/to label contains "(rest)" or "(buffer)" or "extra rest" etc
    return /\((rest|buffer|extra rest)\)/i.test(s.to);
  });
  return { route, stages: renumbered, addonStages };
}

/* ── component ─────────────────────────────────────────── */

const FITNESS = [
  { id: "light", label: "Light", blurb: "I do weekend hikes; 4–6 h walking is my limit" },
  { id: "standard", label: "Standard", blurb: "Regular walker; comfortable with 6–8 h on trail days" },
  { id: "tough", label: "Tough", blurb: "Marathon/altitude veteran; long days don't faze me" },
] as const;

const PACE = [
  { id: "rest-heavy", label: "Rest-heavy", icon: Coffee, blurb: "Extra acclimatization days, low AMS risk" },
  { id: "standard", label: "Standard", icon: Activity, blurb: "Use the base route as-designed" },
  { id: "push", label: "Push it", icon: Gauge, blurb: "Combine days where possible — fitness required" },
] as const;

const GROUP = [
  { id: "solo", label: "Solo" },
  { id: "2", label: "2 people" },
  { id: "3-4", label: "3–4 people" },
  { id: "5+", label: "5+ group" },
] as const;

export default function CustomPlanBuilder({
  trek,
  open,
  initialPlan,
  onClose,
  onSave,
  onDelete,
}: {
  trek: Trek;
  open: boolean;
  initialPlan: CustomPlan | null;
  onClose: () => void;
  onSave: (plan: CustomPlan) => void;
  onDelete: () => void;
}) {
  const recommendedRouteId =
    trek.routes.find((r) => r.recommended)?.id ?? trek.routes[0].id;

  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<CustomPlan>(
    initialPlan ?? {
      name: `My ${trek.title}`,
      startDate: nextSensibleStart(trek.bestMonths),
      groupSize: "2",
      fitness: "standard",
      pace: "standard",
      baseRouteId: recommendedRouteId,
      addons: [],
      createdAt: new Date().toISOString(),
    }
  );

  // reset to initial values whenever drawer reopens
  useEffect(() => {
    if (open) {
      setStep(1);
      setDraft(
        initialPlan ?? {
          name: `My ${trek.title}`,
          startDate: nextSensibleStart(trek.bestMonths),
          groupSize: "2",
          fitness: "standard",
          pace: "standard",
          baseRouteId: recommendedRouteId,
          addons: [],
          createdAt: new Date().toISOString(),
        }
      );
    }
  }, [open, initialPlan, trek, recommendedRouteId]);

  if (!open) return null;

  const addons = (ADDONS_BY_SLUG[trek.spotSlug] ?? []).filter(
    (a) => !a.requiresRouteId || a.requiresRouteId.includes(draft.baseRouteId)
  );

  const { stages } = buildStagesFromCustomPlan(trek, draft);
  const totalDistance = stages.reduce((s, st) => s + (st.distanceKm ?? 0), 0);
  const maxAlt = Math.max(...stages.map((s) => s.altitudeMeters));

  const toggleAddon = (id: string) =>
    setDraft({
      ...draft,
      addons: draft.addons.includes(id)
        ? draft.addons.filter((a) => a !== id)
        : [...draft.addons, id],
    });

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* backdrop */}
      <div
        className="flex-1 bg-black/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      {/* drawer */}
      <div className="w-full sm:max-w-xl h-full bg-card border-l border-border overflow-y-auto flex flex-col animate-slide-in-right">
        {/* header */}
        <div className="sticky top-0 z-10 bg-card border-b border-border px-5 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/30 to-pink-500/30 border border-purple-500/40 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-purple-300" />
          </div>
          <div className="flex-1">
            <h2 className="text-base font-bold text-white leading-tight">
              {initialPlan ? "Edit your custom plan" : "Build your custom plan"}
            </h2>
            <p className="text-xs text-muted">{trek.title}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-card-hover rounded-lg text-muted hover:text-white transition"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* steps */}
        <div className="px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex-1 flex items-center gap-2">
                <div
                  className={`flex-1 h-1.5 rounded-full transition-all ${
                    step >= n
                      ? "bg-gradient-to-r from-purple-500 to-pink-500"
                      : "bg-border"
                  }`}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[11px] uppercase tracking-wider text-muted mt-2">
            <span className={step >= 1 ? "text-white font-semibold" : ""}>
              1. About you
            </span>
            <span className={step >= 2 ? "text-white font-semibold" : ""}>
              2. Route & extras
            </span>
            <span className={step >= 3 ? "text-white font-semibold" : ""}>
              3. Review
            </span>
          </div>
        </div>

        {/* body */}
        <div className="flex-1 px-5 py-6 space-y-6">
          {step === 1 && (
            <>
              <Field
                icon={Sparkles}
                label="Plan name"
                hint="Give your plan a memorable name"
              >
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className="w-full bg-background border border-border rounded-xl px-3 py-2.5 text-foreground focus:outline-none focus:border-primary/60"
                  placeholder="My ABC Trek"
                />
              </Field>

              <Field icon={Calendar} label="Start date" hint="Best season highlighted in trek summary">
                <input
                  type="date"
                  value={draft.startDate}
                  onChange={(e) =>
                    setDraft({ ...draft, startDate: e.target.value })
                  }
                  className="w-full bg-background border border-border rounded-xl px-3 py-2.5 text-foreground focus:outline-none focus:border-primary/60"
                />
              </Field>

              <Field icon={Users} label="Group size">
                <div className="grid grid-cols-4 gap-2">
                  {GROUP.map((g) => (
                    <ChoiceChip
                      key={g.id}
                      active={draft.groupSize === g.id}
                      onClick={() =>
                        setDraft({ ...draft, groupSize: g.id })
                      }
                      label={g.label}
                    />
                  ))}
                </div>
              </Field>

              <Field icon={Activity} label="Your fitness">
                <div className="space-y-2">
                  {FITNESS.map((f) => (
                    <RowChoice
                      key={f.id}
                      active={draft.fitness === f.id}
                      onClick={() => setDraft({ ...draft, fitness: f.id })}
                      title={f.label}
                      blurb={f.blurb}
                    />
                  ))}
                </div>
              </Field>

              <Field icon={Gauge} label="Pace preference">
                <div className="space-y-2">
                  {PACE.map((p) => (
                    <RowChoice
                      key={p.id}
                      active={draft.pace === p.id}
                      onClick={() => setDraft({ ...draft, pace: p.id })}
                      title={p.label}
                      blurb={p.blurb}
                      icon={p.icon}
                    />
                  ))}
                </div>
              </Field>
            </>
          )}

          {step === 2 && (
            <>
              <Field icon={Mountain} label="Base route">
                <div className="space-y-2">
                  {trek.routes.map((r) => (
                    <RowChoice
                      key={r.id}
                      active={draft.baseRouteId === r.id}
                      onClick={() =>
                        setDraft({
                          ...draft,
                          baseRouteId: r.id,
                          // drop addons that don't apply to this route
                          addons: draft.addons.filter((aid) => {
                            const a = (
                              ADDONS_BY_SLUG[trek.spotSlug] ?? []
                            ).find((x) => x.id === aid);
                            return (
                              !a?.requiresRouteId ||
                              a.requiresRouteId.includes(r.id)
                            );
                          }),
                        })
                      }
                      title={`${r.label} · ${r.totalDays} d`}
                      blurb={r.tagline}
                      tag={r.recommended ? "Recommended" : undefined}
                    />
                  ))}
                </div>
              </Field>

              {addons.length > 0 && (
                <Field
                  icon={Plus}
                  label="Add-on stages"
                  hint="Each toggle adds an extra day to your plan"
                >
                  <div className="space-y-2">
                    {addons.map((a) => (
                      <AddonRow
                        key={a.id}
                        active={draft.addons.includes(a.id)}
                        onClick={() => toggleAddon(a.id)}
                        title={a.label}
                        blurb={a.blurb}
                      />
                    ))}
                  </div>
                </Field>
              )}

              <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-xl p-4 flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-purple-300 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-foreground/90 leading-relaxed">
                  <span className="font-semibold text-white">Live preview · </span>
                  {stages.length} days · {totalDistance.toFixed(0)} km · max{" "}
                  {maxAlt.toLocaleString()} m
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <ReviewPanel trek={trek} draft={draft} />
          )}
        </div>

        {/* footer */}
        <div className="sticky bottom-0 bg-card border-t border-border px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {initialPlan && step === 1 && (
              <button
                onClick={() => {
                  if (confirm("Delete this plan?")) onDelete();
                }}
                className="text-sm text-danger/80 hover:text-danger transition"
              >
                Delete plan
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            {step > 1 && (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="flex items-center gap-1.5 px-4 py-2.5 text-sm text-muted hover:text-white transition"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>
            )}
            {step < 3 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm rounded-xl hover:opacity-90 transition"
              >
                Continue
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() =>
                  onSave({ ...draft, createdAt: draft.createdAt || new Date().toISOString() })
                }
                className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm rounded-xl hover:opacity-90 transition"
              >
                <Check className="w-4 h-4" />
                {initialPlan ? "Update plan" : "Save my plan"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── form sub-components ───────────────────────────────────────── */

function Field({
  icon: Icon,
  label,
  hint,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-purple-300" />
        <label className="text-sm font-semibold text-white">{label}</label>
      </div>
      {hint && <p className="text-xs text-muted mb-2">{hint}</p>}
      {children}
    </div>
  );
}

function ChoiceChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 rounded-xl text-sm font-medium transition border ${
        active
          ? "bg-purple-500/20 text-white border-purple-500/60"
          : "bg-background border-border text-muted hover:border-purple-500/40 hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}

function RowChoice({
  active,
  onClick,
  title,
  blurb,
  tag,
  icon: Icon,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  blurb?: string;
  tag?: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-3 rounded-xl border transition ${
        active
          ? "bg-purple-500/10 border-purple-500/60"
          : "bg-background border-border hover:border-purple-500/40"
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition ${
            active ? "border-purple-400 bg-purple-500/30" : "border-border"
          }`}
        >
          {active && <Check className="w-3 h-3 text-purple-300" />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            {Icon && <Icon className="w-4 h-4 text-purple-300" />}
            <span className="text-sm font-semibold text-white">{title}</span>
            {tag && (
              <span className="px-1.5 py-0.5 bg-primary/15 text-primary border border-primary/30 rounded-md text-[10px] font-bold uppercase tracking-wider">
                <Star className="w-2.5 h-2.5 inline mr-0.5" />
                {tag}
              </span>
            )}
          </div>
          {blurb && (
            <p className="text-xs text-muted leading-relaxed mt-0.5">{blurb}</p>
          )}
        </div>
      </div>
    </button>
  );
}

function AddonRow({
  active,
  onClick,
  title,
  blurb,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  blurb: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-3 rounded-xl border transition ${
        active
          ? "bg-purple-500/10 border-purple-500/60"
          : "bg-background border-border hover:border-purple-500/40"
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`w-5 h-5 rounded-md border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition ${
            active
              ? "border-purple-400 bg-purple-500"
              : "border-border bg-background"
          }`}
        >
          {active && <Check className="w-3 h-3 text-white" />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-white">{title}</div>
          <p className="text-xs text-muted leading-relaxed mt-0.5">{blurb}</p>
        </div>
      </div>
    </button>
  );
}

function ReviewPanel({ trek, draft }: { trek: Trek; draft: CustomPlan }) {
  const { stages, route } = buildStagesFromCustomPlan(trek, draft);
  const totalDistance = stages.reduce((s, st) => s + (st.distanceKm ?? 0), 0);
  const maxAlt = Math.max(...stages.map((s) => s.altitudeMeters));

  const start = new Date(draft.startDate);
  const end = new Date(start);
  end.setDate(end.getDate() + stages.length - 1);

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-br from-purple-500/15 to-pink-500/15 border border-purple-500/40 rounded-2xl p-5">
        <div className="text-[11px] uppercase tracking-wider text-purple-300 font-semibold mb-1">
          Your plan
        </div>
        <h3 className="text-xl font-bold text-white mb-1">{draft.name}</h3>
        <p className="text-sm text-muted">
          {start.toLocaleDateString(undefined, { dateStyle: "medium" })} →{" "}
          {end.toLocaleDateString(undefined, { dateStyle: "medium" })}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <ReviewStat label="Days" value={stages.length} />
        <ReviewStat label="Total km" value={totalDistance.toFixed(0)} />
        <ReviewStat label="Max alt" value={`${(maxAlt / 1000).toFixed(2)}k`} />
      </div>

      <div className="bg-card border border-border rounded-xl p-4">
        <div className="text-[11px] uppercase tracking-wider text-muted font-semibold mb-2">
          Personal preferences
        </div>
        <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
          <div>
            <span className="text-muted">Base route · </span>
            <span className="text-white">{route.label}</span>
          </div>
          <div>
            <span className="text-muted">Group · </span>
            <span className="text-white">
              {GROUP.find((g) => g.id === draft.groupSize)?.label}
            </span>
          </div>
          <div>
            <span className="text-muted">Fitness · </span>
            <span className="text-white capitalize">{draft.fitness}</span>
          </div>
          <div>
            <span className="text-muted">Pace · </span>
            <span className="text-white capitalize">
              {draft.pace.replace("-", " ")}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-4">
        <div className="text-[11px] uppercase tracking-wider text-muted font-semibold mb-3">
          Itinerary preview · {stages.length} days
        </div>
        <ol className="space-y-1.5 max-h-72 overflow-y-auto pr-2">
          {stages.map((s) => {
            const date = new Date(start);
            date.setDate(date.getDate() + s.day - 1);
            const isAddon = /\((rest|buffer|extra rest)\)/i.test(s.to);
            return (
              <li
                key={s.day}
                className={`flex items-center gap-3 py-1.5 px-2 rounded-md ${
                  isAddon ? "bg-purple-500/10" : ""
                }`}
              >
                <span className="text-[10px] text-muted font-mono flex-shrink-0 w-12">
                  {date.toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
                <span className="w-6 h-6 rounded-md bg-background border border-border text-[11px] font-bold text-white flex items-center justify-center flex-shrink-0">
                  {s.day}
                </span>
                <span className="text-sm text-foreground/90 truncate flex-1">
                  {s.from} → <span className="text-white">{s.to}</span>
                </span>
                {isAddon && (
                  <span className="text-[10px] text-purple-300 font-semibold uppercase tracking-wider flex-shrink-0">
                    Custom
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function ReviewStat({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="bg-background border border-border rounded-xl p-3 text-center">
      <div className="text-lg font-bold text-white">{value}</div>
      <div className="text-[10px] uppercase tracking-wider text-muted mt-0.5">
        {label}
      </div>
    </div>
  );
}

function nextSensibleStart(months: string[]): string {
  const monthMap: Record<string, number> = {
    Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
    Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
  };
  const today = new Date();
  const nowYear = today.getFullYear();
  const nowMonth = today.getMonth();
  const allowed = months.map((m) => monthMap[m]);
  // first allowed month >= now
  let target = allowed.find((m) => m >= nowMonth);
  let year = nowYear;
  if (target === undefined) {
    target = allowed[0];
    year = nowYear + 1;
  }
  const d = new Date(year, target, 15);
  return d.toISOString().slice(0, 10);
}

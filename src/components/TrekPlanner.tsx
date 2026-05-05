"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  Mountain,
  Footprints,
  Clock,
  TrendingUp,
  TrendingDown,
  MapPin,
  Sparkles,
  ShieldCheck,
  Bed,
  Users,
  Plane,
  Bus,
  Coffee,
  Lightbulb,
  ChevronRight,
  ArrowDownRight,
  Star,
  Zap,
  Compass,
  Wand2,
  Pencil,
  RotateCcw,
} from "lucide-react";
import ClientMap from "@/components/ClientMap";
import type { Trek, Route, ItineraryStage } from "@/data/nepal-itineraries";
import type { TrekMarker } from "@/lib/markers";
import CustomPlanBuilder, {
  buildStagesFromCustomPlan,
  type CustomPlan,
} from "@/components/CustomPlanBuilder";

const KIND_BADGE: Record<
  ItineraryStage["kind"],
  { label: string; color: string; icon: React.ComponentType<{ className?: string }> }
> = {
  trek: { label: "Trek", color: "#10b981", icon: Footprints },
  drive: { label: "Drive", color: "#f59e0b", icon: Bus },
  flight: { label: "Flight", color: "#3b82f6", icon: Plane },
  rest: { label: "Acclimatize", color: "#a855f7", icon: Coffee },
};

const DIFFICULTY_COLOR: Record<Route["difficulty"], string> = {
  Easy: "#22c55e",
  Moderate: "#10b981",
  Challenging: "#f59e0b",
  Expert: "#ef4444",
};

export default function TrekPlanner({ trek }: { trek: Trek }) {
  const STORAGE_KEY = `treknology:customPlan:${trek.spotSlug}`;

  const [activeRouteId, setActiveRouteId] = useState<string>(
    trek.routes.find((r) => r.recommended)?.id ?? trek.routes[0].id
  );
  const [activeDay, setActiveDay] = useState<number | null>(null);
  const [customPlan, setCustomPlan] = useState<CustomPlan | null>(null);
  const [viewMode, setViewMode] = useState<"preset" | "custom">("preset");
  const [builderOpen, setBuilderOpen] = useState(false);

  // load saved plan on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CustomPlan;
        setCustomPlan(parsed);
        setViewMode("custom");
      }
    } catch {
      /* ignore */
    }
  }, [STORAGE_KEY]);

  const presetRoute = useMemo(
    () => trek.routes.find((r) => r.id === activeRouteId) ?? trek.routes[0],
    [trek, activeRouteId]
  );

  // when in custom mode, derive stages from the custom plan
  const customDerived = useMemo(() => {
    if (!customPlan) return null;
    return buildStagesFromCustomPlan(trek, customPlan);
  }, [trek, customPlan]);

  const showingCustom = viewMode === "custom" && customDerived !== null;

  // the "current" view uses preset route OR custom override
  const stages = showingCustom ? customDerived!.stages : presetRoute.stages;
  const baseRoute = showingCustom ? customDerived!.route : presetRoute;

  const totalDistance = useMemo(
    () => stages.reduce((sum, s) => sum + (s.distanceKm ?? 0), 0),
    [stages]
  );

  const totalAscent = useMemo(
    () =>
      stages.reduce(
        (sum, s) =>
          sum + (s.altitudeChangeMeters && s.altitudeChangeMeters > 0 ? s.altitudeChangeMeters : 0),
        0
      ),
    [stages]
  );

  const totalHours = useMemo(
    () => stages.reduce((sum, s) => sum + (s.hours ?? 0), 0),
    [stages]
  );

  const maxAltitude = useMemo(
    () => Math.max(...stages.map((s) => s.altitudeMeters)),
    [stages]
  );

  const waypoints: TrekMarker[] = useMemo(
    () =>
      stages.map((s, i) => ({
        id: `day-${s.day}`,
        coords: s.toCoords,
        title: `Day ${s.day} · ${s.to}`,
        subtitle: `${s.altitudeMeters} m`,
        color:
          activeDay === s.day
            ? "#fbbf24"
            : i === stages.length - 1
            ? "#ef4444"
            : i === 0
            ? "#22c55e"
            : KIND_BADGE[s.kind].color,
      })),
    [stages, activeDay]
  );

  const savePlan = (plan: CustomPlan) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    } catch {
      /* ignore */
    }
    setCustomPlan(plan);
    setViewMode("custom");
    setBuilderOpen(false);
  };

  const deletePlan = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setCustomPlan(null);
    setViewMode("preset");
    setBuilderOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* HERO */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/20 via-card to-card">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse 800px 300px at top right, rgba(34, 197, 94, 0.4), transparent), radial-gradient(ellipse 600px 200px at bottom left, rgba(168, 85, 247, 0.3), transparent)",
          }}
        />
        <div className="relative p-6 sm:p-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/15 text-primary text-xs font-semibold uppercase tracking-wider rounded-full border border-primary/30 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Curated Day-by-Day Plan
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-3 leading-tight">
            {trek.title}
          </h1>
          <p className="text-muted text-lg mb-2">{trek.subtitle}</p>
          <p className="text-sm text-muted/80 mb-6 flex items-center gap-2 flex-wrap">
            <Calendar className="w-4 h-4" /> Best season:{" "}
            <span className="text-white">{trek.bestMonths.join(", ")}</span>
            <span className="mx-1">·</span>
            {trek.startPoint} → {trek.endPoint}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard
              icon={Calendar}
              label="Days"
              value={stages.length}
              color="#3b82f6"
            />
            <StatCard
              icon={Footprints}
              label="Total"
              value={`${totalDistance.toFixed(0)} km`}
              color="#10b981"
            />
            <StatCard
              icon={Mountain}
              label="Max Altitude"
              value={`${maxAltitude.toLocaleString()} m`}
              color="#f59e0b"
            />
            <StatCard
              icon={TrendingUp}
              label="Total Ascent"
              value={`${totalAscent.toLocaleString()} m`}
              color="#a855f7"
            />
          </div>
        </div>
      </div>

      {/* CUSTOM PLAN BANNER (when active) */}
      {showingCustom && customPlan && (
        <div className="bg-gradient-to-br from-purple-500/15 to-pink-500/15 border border-purple-500/40 rounded-2xl p-4 sm:p-5 flex items-center gap-4 flex-wrap">
          <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-purple-500/25 border border-purple-500/40 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-purple-300" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] uppercase tracking-wider text-purple-300 font-semibold mb-1">
              Viewing your custom plan
            </div>
            <h3 className="text-base font-bold text-white truncate">
              {customPlan.name}
            </h3>
            <p className="text-xs text-muted">
              Starting{" "}
              {new Date(customPlan.startDate).toLocaleDateString(undefined, {
                dateStyle: "medium",
              })}{" "}
              · {stages.length} days · {customPlan.addons.length} custom add-on
              {customPlan.addons.length === 1 ? "" : "s"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setBuilderOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 bg-purple-500/15 border border-purple-500/40 text-purple-100 hover:bg-purple-500/25 rounded-lg text-sm font-medium transition"
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit
            </button>
            <button
              onClick={() => setViewMode("preset")}
              className="flex items-center gap-1.5 px-3 py-2 bg-card-hover hover:bg-border text-muted hover:text-white rounded-lg text-sm font-medium transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Switch to preset
            </button>
          </div>
        </div>
      )}

      {/* ROUTE PICKER + CUSTOM CTA (when in preset mode) */}
      {!showingCustom && (
        <section>
          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-primary" />
              Choose your route
            </h2>
            <span className="text-xs text-muted">
              {trek.routes.length} preset
              {trek.routes.length === 1 ? "" : "s"} · or build your own below
            </span>
          </div>
          {trek.routes.length > 1 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
              {trek.routes.map((r) => (
                <RouteOptionCard
                  key={r.id}
                  route={r}
                  active={r.id === activeRouteId}
                  onClick={() => setActiveRouteId(r.id)}
                />
              ))}
            </div>
          )}

          {/* Custom plan CTA card */}
          <button
            onClick={() => setBuilderOpen(true)}
            className="group w-full text-left relative overflow-hidden rounded-2xl border border-purple-500/40 bg-gradient-to-br from-purple-500/15 via-card to-pink-500/10 hover:border-purple-500/70 transition-all"
          >
            <div
              className="absolute inset-0 opacity-50 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 600px 200px at 80% 50%, rgba(168,85,247,0.25), transparent), radial-gradient(ellipse 400px 200px at 0% 100%, rgba(236,72,153,0.18), transparent)",
              }}
            />
            <div className="relative p-4 sm:p-5 flex items-center gap-4 flex-wrap">
              <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center">
                <Wand2 className="w-6 h-6 text-purple-300" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] uppercase tracking-wider text-purple-300 font-semibold mb-1">
                  Personalized · 60-second wizard
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-0.5">
                  {customPlan ? "Edit your custom plan" : "Build your custom plan"}
                </h3>
                <p className="text-xs sm:text-sm text-muted">
                  Pick start date, group, fitness, pace and add-on rest days —
                  get a personalized day-by-day with real dates.
                </p>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold text-sm group-hover:opacity-90 transition">
                {customPlan ? (
                  <>
                    <Pencil className="w-4 h-4" />
                    Edit
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Start
                  </>
                )}
              </div>
            </div>
          </button>

          {/* Switch to existing custom plan */}
          {customPlan && (
            <button
              onClick={() => setViewMode("custom")}
              className="w-full mt-3 text-sm text-purple-300 hover:text-purple-200 transition flex items-center justify-center gap-1.5 py-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              View your saved plan: {customPlan.name}
            </button>
          )}
        </section>
      )}

      {/* OVERVIEW */}
      <section className="bg-card border border-border rounded-2xl p-6">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-3">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-warning" />
            {showingCustom ? `${customPlan?.name} · base: ${baseRoute.label}` : `${baseRoute.label} · at a glance`}
          </h2>
          {!showingCustom && baseRoute.recommended && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary/15 text-primary border border-primary/30 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Star className="w-3 h-3" />
              Recommended
            </span>
          )}
        </div>
        <p className="text-foreground/80 leading-relaxed mb-5">{baseRoute.overview}</p>

        <div className="bg-background/40 border border-border rounded-xl p-4 mb-5">
          <div className="text-[11px] uppercase tracking-wider text-muted font-semibold mb-2 flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-warning" />
            Best for
          </div>
          <p className="text-sm text-foreground">{baseRoute.bestFor}</p>
        </div>

        <div className="mb-5">
          <div className="text-[11px] uppercase tracking-wider text-muted font-semibold mb-2">
            What you'll see
          </div>
          <div className="flex flex-wrap gap-1.5">
            {baseRoute.highlights.map((h) => (
              <span
                key={h}
                className="px-2.5 py-1 bg-primary/10 border border-primary/30 text-primary/90 rounded-md text-xs"
              >
                {h}
              </span>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <InfoBlock
            icon={ShieldCheck}
            title="Permits"
            body={baseRoute.permits.join(" · ")}
            color="#10b981"
          />
          <InfoBlock
            icon={Users}
            title="Group"
            body={baseRoute.group}
            color="#a855f7"
          />
          <InfoBlock icon={Bed} title="Stay" body={baseRoute.accommodation} color="#f59e0b" />
          <InfoBlock
            icon={Clock}
            title="Walking time"
            body={`~${totalHours} h total`}
            color="#3b82f6"
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-2 pt-5 border-t border-border">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-card-hover rounded-full text-sm">
            <span className="w-2 h-2 rounded-full bg-success" />
            Start · {trek.startPoint}
          </span>
          <ArrowDownRight className="w-4 h-4 text-muted self-center" />
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-card-hover rounded-full text-sm">
            <span className="w-2 h-2 rounded-full bg-danger" />
            End · {trek.endPoint}
          </span>
          <span
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ml-auto"
            style={{
              background: `${DIFFICULTY_COLOR[baseRoute.difficulty]}22`,
              color: DIFFICULTY_COLOR[baseRoute.difficulty],
              border: `1px solid ${DIFFICULTY_COLOR[baseRoute.difficulty]}55`,
            }}
          >
            <Mountain className="w-3.5 h-3.5" />
            {baseRoute.difficulty}
          </span>
        </div>
      </section>

      {/* WAYPOINT MAP */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Route waypoints
          </h2>
          <span className="text-xs text-muted">
            {stages.length} stops · hover days to highlight
          </span>
        </div>
        <ClientMap
          geojsonUrl="/geo/nepal/nepal-provinces.geojson"
          nameProp="province"
          markers={waypoints}
          height="420px"
        />
      </section>

      {/* DAY TIMELINE */}
      <section>
        <h2 className="text-xl font-semibold text-white mb-5 flex items-center gap-2">
          <Footprints className="w-5 h-5 text-primary" />
          Day-by-day plan · {showingCustom ? customPlan?.name : baseRoute.label}
        </h2>

        <div className="relative">
          <div className="absolute left-[19px] sm:left-[27px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary via-border to-danger/50" />

          <div className="space-y-4">
            {stages.map((stage, i) => (
              <DayCard
                key={`${baseRoute.id}-${stage.day}`}
                stage={stage}
                isFirst={i === 0}
                isLast={i === stages.length - 1}
                isActive={activeDay === stage.day}
                onHover={() => setActiveDay(stage.day)}
                onLeave={() => setActiveDay(null)}
                dateOffset={
                  showingCustom && customPlan
                    ? { startDate: customPlan.startDate, dayIndex: i }
                    : undefined
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* BUILDER DRAWER */}
      <CustomPlanBuilder
        trek={trek}
        open={builderOpen}
        initialPlan={customPlan}
        onClose={() => setBuilderOpen(false)}
        onSave={savePlan}
        onDelete={deletePlan}
      />

      {/* FOOTER */}
      <div className="text-center bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/30 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-2">
          Ready to lace up?
        </h3>
        <p className="text-muted text-sm mb-2">
          Save this trek to your dream list and tick villages off as you walk
          them.
        </p>
        <p className="text-xs text-muted/70">
          Plan based on standard tea-house schedules · always carry buffer days
          for weather and AMS
        </p>
      </div>
    </div>
  );
}

/* ── sub-components ────────────────────────────────────────────────────── */

function RouteOptionCard({
  route,
  active,
  onClick,
}: {
  route: Route;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`text-left bg-card border rounded-2xl p-4 transition-all hover:border-primary/50 ${
        active
          ? "border-primary shadow-[0_0_0_1px_rgba(16,185,129,0.4)]"
          : "border-border"
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h3 className="text-base font-bold text-white">{route.label}</h3>
            {route.recommended && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-primary/15 text-primary border border-primary/30 rounded-md text-[10px] font-bold uppercase tracking-wider">
                <Star className="w-2.5 h-2.5" />
                Top pick
              </span>
            )}
          </div>
          <p className="text-xs text-muted leading-relaxed">{route.tagline}</p>
        </div>
        {active && (
          <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
            <span className="text-[11px] text-white font-bold">✓</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-1.5 my-3">
        <MiniStat icon={Calendar} value={`${route.totalDays}d`} label="Days" />
        <MiniStat icon={Footprints} value={`${route.totalDistanceKm}`} label="km" />
        <MiniStat
          icon={Mountain}
          value={`${(route.maxAltitudeMeters / 1000).toFixed(2)}k`}
          label="Max m"
        />
      </div>

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-border">
        <span
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold"
          style={{
            background: `${DIFFICULTY_COLOR[route.difficulty]}22`,
            color: DIFFICULTY_COLOR[route.difficulty],
          }}
        >
          {route.difficulty}
        </span>
        <span className="text-[11px] text-muted">{route.bestFor.split(" · ")[0]}</span>
      </div>
    </button>
  );
}

function MiniStat({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}) {
  return (
    <div className="bg-background/40 border border-border rounded-lg p-2 text-center">
      <Icon className="w-3 h-3 text-muted mx-auto mb-0.5" />
      <div className="text-sm font-bold text-white leading-none">{value}</div>
      <div className="text-[9px] uppercase tracking-wider text-muted mt-0.5">
        {label}
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  label: string;
  value: string | number;
  color: string;
}) {
  return (
    <div className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4" style={{ color }} />
        <span className="text-[11px] uppercase tracking-wider text-muted font-medium">
          {label}
        </span>
      </div>
      <div className="text-xl sm:text-2xl font-bold text-white">{value}</div>
    </div>
  );
}

function InfoBlock({
  icon: Icon,
  title,
  body,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  color: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}22`, color }}
      >
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-wider text-muted font-medium mb-0.5">
          {title}
        </div>
        <div className="text-sm text-foreground">{body}</div>
      </div>
    </div>
  );
}

function DayCard({
  stage,
  isFirst,
  isLast,
  isActive,
  onHover,
  onLeave,
  dateOffset,
}: {
  stage: ItineraryStage;
  isFirst: boolean;
  isLast: boolean;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
  dateOffset?: { startDate: string; dayIndex: number };
}) {
  const KindIcon = KIND_BADGE[stage.kind].icon;
  const kindColor = KIND_BADGE[stage.kind].color;
  const date = dateOffset
    ? (() => {
        const d = new Date(dateOffset.startDate);
        d.setDate(d.getDate() + dateOffset.dayIndex);
        return d.toLocaleDateString(undefined, {
          weekday: "short",
          month: "short",
          day: "numeric",
        });
      })()
    : null;

  return (
    <div
      className="relative pl-12 sm:pl-16 group"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div
        className={`absolute left-0 top-3 flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 rounded-full border-2 transition-all ${
          isActive ? "scale-110" : ""
        }`}
        style={{
          background: isFirst
            ? "#22c55e"
            : isLast
            ? "#ef4444"
            : stage.acclimatization
            ? "#a855f7"
            : kindColor,
          borderColor: "rgba(255,255,255,0.15)",
          boxShadow: isActive ? `0 0 24px ${kindColor}88` : undefined,
        }}
      >
        <span className="text-white font-bold text-sm sm:text-base">
          {stage.day}
        </span>
      </div>

      <div
        className={`bg-card border rounded-2xl p-5 transition-all ${
          isActive
            ? "border-primary/60 shadow-[0_0_0_1px_rgba(16,185,129,0.3)]"
            : "border-border hover:border-primary/40"
        }`}
      >
        <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              {date && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-purple-500/15 text-purple-300 rounded-md text-[11px] font-mono font-semibold border border-purple-500/30">
                  <Calendar className="w-3 h-3" />
                  {date}
                </span>
              )}
              <span
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider"
                style={{
                  background: `${kindColor}22`,
                  color: kindColor,
                  border: `1px solid ${kindColor}44`,
                }}
              >
                <KindIcon className="w-3 h-3" />
                {KIND_BADGE[stage.kind].label}
              </span>
              {stage.acclimatization && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-purple-500/15 text-purple-300 rounded-full text-[11px] font-semibold uppercase tracking-wider border border-purple-500/30">
                  Acclimatization Day
                </span>
              )}
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white leading-tight flex items-center gap-2 flex-wrap">
              <span>{stage.from}</span>
              <ChevronRight className="w-4 h-4 text-muted" />
              <span className="text-primary">{stage.to}</span>
            </h3>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted uppercase tracking-wider">
              End altitude
            </div>
            <div className="text-lg font-bold text-white">
              {stage.altitudeMeters.toLocaleString()} m
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {stage.distanceKm !== null && (
            <Pill icon={Footprints} label={`${stage.distanceKm} km`} />
          )}
          {stage.hours !== null && (
            <Pill icon={Clock} label={`${stage.hours} h`} />
          )}
          {typeof stage.altitudeChangeMeters === "number" &&
            stage.altitudeChangeMeters !== 0 && (
              <Pill
                icon={
                  stage.altitudeChangeMeters > 0 ? TrendingUp : TrendingDown
                }
                label={`${stage.altitudeChangeMeters > 0 ? "+" : ""}${stage.altitudeChangeMeters} m`}
                color={stage.altitudeChangeMeters > 0 ? "#22c55e" : "#f97316"}
              />
            )}
        </div>

        <p className="text-foreground/85 leading-relaxed mb-4">
          {stage.description}
        </p>

        {stage.landmarks.length > 0 && (
          <div className="mb-3">
            <div className="text-[11px] uppercase tracking-wider text-muted font-semibold mb-2 flex items-center gap-1.5">
              <MapPin className="w-3 h-3" />
              Landmarks today
            </div>
            <div className="flex flex-wrap gap-1.5">
              {stage.landmarks.map((l) => (
                <span
                  key={l}
                  className="px-2.5 py-1 bg-card-hover border border-border rounded-md text-xs text-foreground/85"
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
        )}

        {stage.tips && (
          <div className="mt-3 p-3 bg-warning/10 border border-warning/30 rounded-xl flex items-start gap-2">
            <Lightbulb className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
            <p className="text-sm text-warning/90 leading-relaxed">
              <span className="font-semibold">Tip · </span>
              {stage.tips}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function Pill({
  icon: Icon,
  label,
  color = "#10b981",
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  color?: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-background/50 border border-border rounded-lg text-sm font-medium"
      style={{ color }}
    >
      <Icon className="w-3.5 h-3.5" />
      {label}
    </span>
  );
}

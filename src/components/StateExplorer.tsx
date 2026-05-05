"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Mountain } from "lucide-react";
import ClientMap from "@/components/ClientMap";
import { LANDFORM_META, LANDFORM_ORDER } from "@/lib/landforms";
import { spotMarker } from "@/lib/markers";
import { stateNameToSlug } from "@/lib/geo";
import type { Spot, LandformKind } from "@/types/database";

type Props = {
  spots: Spot[];
  stateSlug: string;
  districtGeojson?: string;
  spotHrefBase?: string;
};

type Filter = LandformKind | "all";

export default function StateExplorer({
  spots,
  stateSlug,
  districtGeojson,
  spotHrefBase = "/states",
}: Props) {
  const [filter, setFilter] = useState<Filter>("all");

  const available = useMemo(() => {
    const present = new Set(spots.map((s) => s.kind));
    return LANDFORM_ORDER.filter((k) => present.has(k));
  }, [spots]);

  const filtered = useMemo(
    () => (filter === "all" ? spots : spots.filter((s) => s.kind === filter)),
    [spots, filter]
  );

  return (
    <div className="space-y-6">
      {districtGeojson ? (
        <ClientMap
          geojsonUrl={districtGeojson}
          nameProp="district"
          markers={filtered.map((s) => spotMarker(s, spotHrefBase))}
          height="600px"
        />
      ) : (
        <ClientMap
          geojsonUrl="/geo/india-states.geojson"
          nameProp="ST_NM"
          markers={filtered.map((s) => spotMarker(s, spotHrefBase))}
          height="600px"
          isFeatureActive={(name) => stateNameToSlug(name) === stateSlug}
          activeKey={stateSlug}
          showLabels={false}
        />
      )}

      <div>
        <h2 className="text-xl font-semibold text-white mb-3">
          Trails &amp; landmarks
        </h2>
        <div className="flex gap-2 flex-wrap mb-5">
          <FilterChip
            active={filter === "all"}
            onClick={() => setFilter("all")}
            color="#10b981"
            label="All"
            count={spots.length}
          />
          {available.map((k) => {
            const meta = LANDFORM_META[k];
            const count = spots.filter((s) => s.kind === k).length;
            return (
              <FilterChip
                key={k}
                active={filter === k}
                onClick={() => setFilter(k)}
                color={meta.color}
                label={meta.label}
                count={count}
              />
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-card border border-border rounded-2xl p-8 text-center text-muted">
          No trails match this filter yet.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((spot, i) => {
            const meta = LANDFORM_META[spot.kind];
            return (
              <Link
                key={spot.slug}
                href={`${spotHrefBase}/${stateSlug}/${spot.slug}`}
                className="group animate-fade-in"
                style={{ animationDelay: `${Math.min(i, 12) * 30}ms` }}
              >
                <div className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all h-full">
                  <div
                    className="h-24 flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${meta.color}55, ${meta.color}11)`,
                    }}
                  >
                    <Mountain className="w-8 h-8 text-white/80" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: meta.color }}
                      />
                      <span className="text-xs uppercase tracking-wider text-muted font-medium">
                        {meta.label.slice(0, -1)}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {spot.name}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed mb-3 line-clamp-2">
                      {spot.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted mb-3">
                      <span>Difficulty: {spot.difficulty}</span>
                      {spot.altitudeMeters ? (
                        <span>{spot.altitudeMeters} m</span>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-primary font-medium">
                      View details
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  color,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  color: string;
  label: string;
  count: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium border transition flex items-center gap-2 ${
        active
          ? "text-white"
          : "bg-card text-foreground/80 border-border hover:border-primary/50"
      }`}
      style={
        active ? { background: color, borderColor: color, color: "#0b1712" } : {}
      }
    >
      <span
        className="w-2 h-2 rounded-full"
        style={{ background: active ? "#0b1712" : color }}
      />
      {label}
      <span className={active ? "opacity-80" : "text-muted"}>· {count}</span>
    </button>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  Circle,
  Trash2,
  Upload,
  Loader2,
  MapPin,
  ArrowLeft,
  Flag,
  Sparkles,
} from "lucide-react";
import { createClient } from "@/lib/supabase";
import ClientMap from "@/components/ClientMap";
import { SPOTS } from "@/data/spots";
import { STATES, getState } from "@/data/states";
import { LANDFORM_META } from "@/lib/landforms";
import { DISTRICT_GEOJSON, stateNameToSlug } from "@/lib/geo";
import { spotMarker } from "@/lib/markers";

type TodoRow = {
  id: string;
  spot_slug: string;
  state_slug: string;
  completed: boolean;
  completed_at: string | null;
  note: string | null;
  photos: string[] | null;
};

export default function TodoExplorer() {
  const [todos, setTodos] = useState<TodoRow[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [selectedState, setSelectedState] = useState<string | null>(null);

  const load = async () => {
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      setTodos([]);
      return;
    }
    const { data } = await supabase
      .from("todos")
      .select("*")
      .eq("user_id", userData.user.id)
      .order("created_at", { ascending: false });
    setTodos(data ?? []);
  };

  useEffect(() => {
    load();
  }, []);

  const byState = useMemo(() => {
    const map = new Map<string, TodoRow[]>();
    (todos ?? []).forEach((t) => {
      const list = map.get(t.state_slug) ?? [];
      list.push(t);
      map.set(t.state_slug, list);
    });
    return map;
  }, [todos]);

  const savedSlugs = useMemo(() => new Set(byState.keys()), [byState]);

  const totals = useMemo(() => {
    const all = todos ?? [];
    return {
      states: byState.size,
      spots: all.length,
      completed: all.filter((t) => t.completed).length,
    };
  }, [todos, byState]);

  const toggle = async (t: TodoRow) => {
    setBusy(t.id);
    const supabase = createClient();
    await supabase
      .from("todos")
      .update({
        completed: !t.completed,
        completed_at: !t.completed ? new Date().toISOString() : null,
      })
      .eq("id", t.id);
    await load();
    setBusy(null);
  };

  const remove = async (id: string) => {
    setBusy(id);
    const supabase = createClient();
    await supabase.from("todos").delete().eq("id", id);
    await load();
    setBusy(null);
  };

  const uploadPhoto = async (t: TodoRow, file: File) => {
    setBusy(t.id);
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      setBusy(null);
      return;
    }
    const path = `${userData.user.id}/${t.id}/${Date.now()}-${file.name}`;
    const { error: upErr } = await supabase.storage
      .from("trek-photos")
      .upload(path, file);
    if (!upErr) {
      const {
        data: { publicUrl },
      } = supabase.storage.from("trek-photos").getPublicUrl(path);
      const nextPhotos = [...(t.photos ?? []), publicUrl];
      await supabase
        .from("todos")
        .update({ photos: nextPhotos })
        .eq("id", t.id);
      await load();
    }
    setBusy(null);
  };

  if (todos === null) {
    return (
      <div className="flex items-center justify-center py-20 text-muted">
        <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading your map…
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="text-center py-20 bg-card border border-border rounded-2xl">
        <MapPin className="w-10 h-10 text-muted mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-white mb-2">
          No dream destinations yet
        </h3>
        <p className="text-muted mb-5">
          Pick a trail from the map and save it to begin.
        </p>
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary-hover text-white font-medium rounded-xl transition"
        >
          Open the map
        </Link>
      </div>
    );
  }

  if (selectedState) {
    return (
      <StateDrilldown
        stateSlug={selectedState}
        todos={byState.get(selectedState) ?? []}
        busy={busy}
        onBack={() => setSelectedState(null)}
        onToggle={toggle}
        onRemove={remove}
        onUpload={uploadPhoto}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-3 gap-3">
        <StatCard label="States marked" value={totals.states} color="#10b981" />
        <StatCard label="Dream spots" value={totals.spots} color="#3b82f6" />
        <StatCard
          label="Completed"
          value={`${totals.completed} / ${totals.spots}`}
          color="#f59e0b"
        />
      </div>

      <div className="bg-card border border-border rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3 px-1">
          <div>
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
              Your India
            </h2>
            <p className="text-xs text-muted">
              Tap a highlighted state to review and complete spots in it.
            </p>
          </div>
          <span className="text-xs text-muted">
            {totals.states} / {STATES.length} unlocked
          </span>
        </div>
        <ClientMap
          geojsonUrl="/geo/india-states.geojson"
          nameProp="ST_NM"
          height="560px"
          getFeatureHref={(name) => {
            const slug = stateNameToSlug(name);
            if (!slug) return null;
            return savedSlugs.has(slug) ? `#${slug}` : null;
          }}
          onFeatureSelect={(name) => {
            const slug = stateNameToSlug(name);
            if (slug && savedSlugs.has(slug)) setSelectedState(slug);
          }}
        />
      </div>

      <div>
        <h2 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
          States with saved spots
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from(byState.entries())
            .map(([slug, list]) => ({
              slug,
              list,
              state: getState(slug),
            }))
            .filter((x) => x.state)
            .sort((a, b) => a.state!.name.localeCompare(b.state!.name))
            .map(({ slug, list, state }) => {
              const done = list.filter((t) => t.completed).length;
              const pending = list.length - done;
              return (
                <button
                  key={slug}
                  onClick={() => setSelectedState(slug)}
                  className="text-left bg-card border border-border rounded-2xl p-5 hover:border-primary/50 transition group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-base font-semibold text-white group-hover:text-primary transition">
                      {state!.name}
                    </h3>
                    <span className="text-xs text-muted">{list.length}</span>
                  </div>
                  <p className="text-xs text-muted mb-4 line-clamp-2">
                    {state!.tagline}
                  </p>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="inline-flex items-center gap-1 text-amber-400">
                      <Flag className="w-3.5 h-3.5" /> {pending} pending
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {done} done
                    </span>
                  </div>
                </button>
              );
            })}
        </div>
      </div>
    </div>
  );
}

function StateDrilldown({
  stateSlug,
  todos,
  busy,
  onBack,
  onToggle,
  onRemove,
  onUpload,
}: {
  stateSlug: string;
  todos: TodoRow[];
  busy: string | null;
  onBack: () => void;
  onToggle: (t: TodoRow) => void;
  onRemove: (id: string) => void;
  onUpload: (t: TodoRow, file: File) => void;
}) {
  const state = getState(stateSlug);
  if (!state) {
    return (
      <button onClick={onBack} className="text-primary">
        Back
      </button>
    );
  }

  const pending = todos.filter((t) => !t.completed);
  const completed = todos.filter((t) => t.completed);
  const districtGeojson = DISTRICT_GEOJSON[stateSlug];

  const pendingSpots = pending
    .map((t) => SPOTS.find((s) => s.slug === t.spot_slug))
    .filter((s): s is NonNullable<typeof s> => !!s);

  return (
    <div className="space-y-5">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-muted hover:text-white text-sm transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to India map
      </button>

      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1">
            {state.name}
          </h2>
          <p className="text-muted text-sm max-w-xl">{state.tagline}</p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/30">
            <Flag className="w-4 h-4" /> {pending.length} pending
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/30">
            <Sparkles className="w-4 h-4" /> {completed.length} done
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-5 items-start">
        <div className="bg-card border border-border rounded-2xl p-4">
          <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-3 px-1">
            {districtGeojson ? "Districts with pins" : "Pinned spots"}
          </h3>
          {districtGeojson ? (
            <ClientMap
              geojsonUrl={districtGeojson}
              nameProp="district"
              markers={pendingSpots.map((s) => spotMarker(s))}
              height="520px"
              showLabels={false}
            />
          ) : (
            <ClientMap
              geojsonUrl="/geo/india-states.geojson"
              nameProp="ST_NM"
              markers={pendingSpots.map((s) => spotMarker(s))}
              height="520px"
              isFeatureActive={(name) =>
                stateNameToSlug(name) === stateSlug
              }
              activeKey={stateSlug}
              showLabels={false}
            />
          )}
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-white uppercase tracking-wider px-1">
            Dream list ({todos.length})
          </h3>
          {pending.length === 0 && completed.length > 0 && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 text-sm text-emerald-300">
              You&apos;ve completed every saved spot in {state.name}. Keep
              going!
            </div>
          )}

          <div className="space-y-3">
            {pending.map((t) => (
              <TodoCard
                key={t.id}
                todo={t}
                stateSlug={stateSlug}
                busy={busy === t.id}
                onToggle={onToggle}
                onRemove={onRemove}
                onUpload={onUpload}
              />
            ))}
          </div>

          {completed.length > 0 && (
            <>
              <h4 className="text-[11px] font-semibold text-muted uppercase tracking-wider pt-3 pl-1">
                Completed
              </h4>
              <div className="space-y-3">
                {completed.map((t) => (
                  <TodoCard
                    key={t.id}
                    todo={t}
                    stateSlug={stateSlug}
                    busy={busy === t.id}
                    onToggle={onToggle}
                    onRemove={onRemove}
                    onUpload={onUpload}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function TodoCard({
  todo: t,
  stateSlug,
  busy,
  onToggle,
  onRemove,
  onUpload,
}: {
  todo: TodoRow;
  stateSlug: string;
  busy: boolean;
  onToggle: (t: TodoRow) => void;
  onRemove: (id: string) => void;
  onUpload: (t: TodoRow, file: File) => void;
}) {
  const spot = SPOTS.find((s) => s.slug === t.spot_slug);
  if (!spot) return null;
  const meta = LANDFORM_META[spot.kind];

  return (
    <div className="bg-card border border-border rounded-2xl p-4 flex gap-3">
      <button
        onClick={() => onToggle(t)}
        disabled={busy}
        className="flex-shrink-0 pt-0.5"
        aria-label={t.completed ? "Mark incomplete" : "Mark complete"}
      >
        {t.completed ? (
          <CheckCircle2 className="w-7 h-7 text-emerald-400" />
        ) : (
          <Circle className="w-7 h-7 text-muted hover:text-primary transition" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: meta.color }}
          />
          <span className="text-[11px] uppercase tracking-wider text-muted font-medium">
            {meta.label.slice(0, -1)}
            {spot.altitudeMeters ? ` · ${spot.altitudeMeters} m` : ""}
          </span>
        </div>
        <Link
          href={`/states/${stateSlug}/${spot.slug}`}
          className={`text-[15px] font-semibold hover:text-primary transition block ${
            t.completed ? "text-muted line-through" : "text-white"
          }`}
        >
          {spot.name}
        </Link>
        {t.completed_at && (
          <div className="text-xs text-emerald-400 mt-1">
            Completed {new Date(t.completed_at).toLocaleDateString()}
          </div>
        )}
        {t.photos && t.photos.length > 0 && (
          <div className="flex gap-1.5 mt-2 flex-wrap">
            {t.photos.map((url, i) => (
              <div
                key={i}
                className="relative w-14 h-14 rounded-md overflow-hidden border border-border"
              >
                <Image
                  src={url}
                  alt="trek memory"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col items-end gap-1">
        <label className="p-1.5 bg-card-hover hover:bg-border rounded-md text-white cursor-pointer transition">
          <Upload className="w-4 h-4" />
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onUpload(t, f);
            }}
          />
        </label>
        <button
          onClick={() => onRemove(t.id)}
          disabled={busy}
          className="p-1.5 text-muted hover:text-danger transition"
          aria-label="Remove"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string | number;
  color: string;
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex items-center gap-2 mb-1">
        <span
          className="w-2 h-2 rounded-full"
          style={{ background: color }}
        />
        <span className="text-[11px] uppercase tracking-wider text-muted font-medium">
          {label}
        </span>
      </div>
      <div className="text-xl font-bold text-white">{value}</div>
    </div>
  );
}

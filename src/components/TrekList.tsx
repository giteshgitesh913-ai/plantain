"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Circle,
  Trash2,
  Upload,
  Loader2,
  MapPin,
} from "lucide-react";
import { createClient } from "@/lib/supabase";
import { SPOTS } from "@/data/spots";
import { getState } from "@/data/states";
import { LANDFORM_META } from "@/lib/landforms";

type TodoRow = {
  id: string;
  spot_slug: string;
  state_slug: string;
  completed: boolean;
  completed_at: string | null;
  note: string | null;
  photos: string[] | null;
};

export default function TrekList() {
  const [todos, setTodos] = useState<TodoRow[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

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
        <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading your list…
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="text-center py-20 bg-card border border-border rounded-2xl">
        <MapPin className="w-10 h-10 text-muted mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-white mb-2">
          No treks yet
        </h3>
        <p className="text-muted mb-5">
          Pick a trail from the map and add it to your list.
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

  return (
    <div className="space-y-4">
      {todos.map((t) => {
        const spot = SPOTS.find((s) => s.slug === t.spot_slug);
        const state = getState(t.state_slug);
        if (!spot || !state) return null;
        const meta = LANDFORM_META[spot.kind];
        return (
          <div
            key={t.id}
            className="bg-card border border-border rounded-2xl p-5 flex flex-col md:flex-row md:items-center gap-4"
          >
            <button
              onClick={() => toggle(t)}
              disabled={busy === t.id}
              className="flex-shrink-0"
              aria-label={t.completed ? "Mark incomplete" : "Mark complete"}
            >
              {t.completed ? (
                <CheckCircle2 className="w-8 h-8 text-success" />
              ) : (
                <Circle className="w-8 h-8 text-muted hover:text-primary transition" />
              )}
            </button>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: meta.color }}
                />
                <span className="text-xs uppercase tracking-wider text-muted font-medium">
                  {meta.label.slice(0, -1)} · {state.name}
                </span>
              </div>
              <Link
                href={`/states/${state.slug}/${spot.slug}`}
                className={`text-lg font-semibold hover:text-primary transition ${
                  t.completed ? "text-muted line-through" : "text-white"
                }`}
              >
                {spot.name}
              </Link>
              {t.completed_at && (
                <div className="text-xs text-success mt-1">
                  Completed {new Date(t.completed_at).toLocaleDateString()}
                </div>
              )}
              {t.photos && t.photos.length > 0 && (
                <div className="flex gap-2 mt-3 flex-wrap">
                  {t.photos.map((url, i) => (
                    <div
                      key={i}
                      className="relative w-20 h-20 rounded-lg overflow-hidden border border-border"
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

            <div className="flex items-center gap-2">
              <label className="flex items-center gap-1.5 px-3 py-2 bg-card-hover hover:bg-border rounded-lg text-sm text-white cursor-pointer transition">
                <Upload className="w-4 h-4" />
                <span className="hidden sm:inline">Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) uploadPhoto(t, f);
                  }}
                />
              </label>
              <button
                onClick={() => remove(t.id)}
                disabled={busy === t.id}
                className="p-2 text-muted hover:text-danger transition"
                aria-label="Remove"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

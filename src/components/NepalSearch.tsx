"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import Link from "next/link";
import { Search, MapPin, X } from "lucide-react";
import { NEPAL_SPOTS } from "@/data/nepal-spots";
import { NEPAL_PROVINCES } from "@/data/nepal-provinces";
import { LANDFORM_META } from "@/lib/landforms";

export default function NepalSearch() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    return NEPAL_SPOTS.filter((s) =>
      s.name.toLowerCase().includes(query)
    ).slice(0, 10);
  }, [q]);

  useEffect(() => setActive(0), [q]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const provinceName = (slug: string) =>
    NEPAL_PROVINCES.find((p) => p.slug === slug)?.name ?? slug;

  return (
    <div ref={wrapRef} className="relative">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (!results.length) return;
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => (a + 1) % results.length);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => (a - 1 + results.length) % results.length);
            } else if (e.key === "Enter") {
              e.preventDefault();
              const s = results[active];
              if (s) window.location.href = `/nepal/${s.stateSlug}/${s.slug}`;
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          placeholder="Search Nepal — try 'Everest', 'Rara', 'Pokhara', 'Bandipur'…"
          className="w-full pl-11 pr-10 py-3 bg-card border border-border rounded-xl text-white placeholder:text-muted focus:border-primary focus:outline-none transition"
        />
        {q && (
          <button
            onClick={() => {
              setQ("");
              setOpen(false);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-muted hover:text-white hover:bg-card-hover"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {open && q.trim() && (
        <div className="absolute z-20 top-full mt-2 w-full bg-card border border-border rounded-xl shadow-xl overflow-hidden max-h-96 overflow-y-auto">
          {results.length === 0 ? (
            <div className="px-4 py-5 text-sm text-muted">
              No Nepal spots match <span className="text-white">&ldquo;{q}&rdquo;</span>.
            </div>
          ) : (
            results.map((s, i) => {
              const meta = LANDFORM_META[s.kind];
              return (
                <Link
                  key={`${s.stateSlug}-${s.slug}`}
                  href={`/nepal/${s.stateSlug}/${s.slug}`}
                  onClick={() => {
                    setOpen(false);
                    setQ("");
                  }}
                  onMouseEnter={() => setActive(i)}
                  className={`flex items-start gap-3 px-4 py-3 border-b border-border last:border-0 transition ${
                    i === active ? "bg-card-hover" : "hover:bg-card-hover"
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0"
                    style={{ background: meta.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-white font-medium truncate">
                      {s.name}
                    </div>
                    <div className="text-xs text-muted flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      {provinceName(s.stateSlug)}
                      <span className="opacity-60">·</span>
                      <span className="capitalize">{meta.label.slice(0, -1)}</span>
                      {s.altitudeMeters ? (
                        <>
                          <span className="opacity-60">·</span>
                          <span>{s.altitudeMeters} m</span>
                        </>
                      ) : null}
                    </div>
                  </div>
                </Link>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

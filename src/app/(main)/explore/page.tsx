"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { STATES } from "@/data/states";
import { SPOTS } from "@/data/spots";
import ClientMap from "@/components/ClientMap";
import { stateNameToSlug } from "@/lib/geo";

export default function ExplorePage() {
  const spotsByState = STATES.map((s) => ({
    state: s,
    count: SPOTS.filter((sp) => sp.stateSlug === s.slug).length,
  }));
  const liveSlugs = new Set(
    spotsByState.filter((s) => s.count > 0).map((s) => s.state.slug)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-4 flex items-center gap-2 text-sm">
        <span className="text-primary font-medium">India</span>
        <span className="text-muted">·</span>
        <Link href="/nepal" className="text-muted hover:text-white transition">
          Nepal
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
          Explore India
        </h1>
        <p className="text-muted">
          Click a state to open its trail map — more states rolling out soon.
        </p>
      </div>

      <div className="mb-10">
        <ClientMap
          geojsonUrl="/geo/india-states.geojson"
          nameProp="ST_NM"
          height="600px"
          getFeatureHref={(name) => {
            const slug = stateNameToSlug(name);
            if (!slug) return null;
            return liveSlugs.has(slug) ? `/states/${slug}` : null;
          }}
        />
      </div>

      <h2 className="text-xl font-semibold text-white mb-4">States</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {spotsByState.map(({ state, count }, i) => {
          const live = liveSlugs.has(state.slug);
          return (
            <Link
              key={state.slug}
              href={`/states/${state.slug}`}
              className="group animate-fade-in"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all h-full">
                <div className="h-28 bg-gradient-to-br from-primary/30 via-primary/10 to-accent/10 flex items-center justify-center">
                  <MapPin className="w-10 h-10 text-primary" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-white">
                      {state.name}
                    </h3>
                    {live ? (
                      <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-full">
                        {count} spots
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-card-hover text-muted text-xs rounded-full">
                        soon
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted leading-relaxed mb-4">
                    {state.tagline}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-primary font-medium">
                    Explore
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

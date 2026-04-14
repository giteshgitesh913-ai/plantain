import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Mountain } from "lucide-react";
import { getState, STATES } from "@/data/states";
import { getSpotsByState } from "@/data/spots";
import ClientMap from "@/components/ClientMap";
import { spotMarker } from "@/lib/markers";
import LegendPanel from "@/components/LegendPanel";
import { LANDFORM_META } from "@/lib/landforms";

export function generateStaticParams() {
  return STATES.map((s) => ({ slug: s.slug }));
}

export default async function StatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const state = getState(slug);
  if (!state) notFound();

  const spots = getSpotsByState(slug);
  const kinds = Array.from(new Set(spots.map((s) => s.kind)));
  const markers = spots.map(spotMarker);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Link
        href="/explore"
        className="inline-flex items-center gap-2 text-muted hover:text-white text-sm mb-4 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Explore
      </Link>

      <div className="flex items-start justify-between gap-4 mb-8 flex-wrap">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            {state.name}
          </h1>
          <p className="text-muted max-w-2xl">{state.tagline}</p>
        </div>
        <span className="px-3 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full border border-primary/20">
          {state.terrain}
        </span>
      </div>

      <div className="grid lg:grid-cols-[260px_1fr] gap-6 mb-10">
        <div className="space-y-4">
          <LegendPanel available={kinds} />
          <div className="bg-card border border-border rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">
              Quick Stats
            </h3>
            <dl className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-muted">Spots</dt>
                <dd className="text-foreground font-medium">{spots.length}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted">Landforms</dt>
                <dd className="text-foreground font-medium">{kinds.length}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted">Terrain</dt>
                <dd className="text-foreground font-medium">{state.terrain}</dd>
              </div>
            </dl>
          </div>
        </div>

        <ClientMap
          center={state.center}
          zoom={state.zoom}
          markers={markers}
          height="560px"
          minZoom={6}
          maxZoom={13}
        />
      </div>

      <h2 className="text-xl font-semibold text-white mb-4">
        Trails &amp; landmarks
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {spots.map((spot, i) => {
          const meta = LANDFORM_META[spot.kind];
          return (
            <Link
              key={spot.slug}
              href={`/states/${state.slug}/${spot.slug}`}
              className="group animate-fade-in"
              style={{ animationDelay: `${i * 40}ms` }}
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
    </div>
  );
}

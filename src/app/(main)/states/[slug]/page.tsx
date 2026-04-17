import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getState, STATES } from "@/data/states";
import { getSpotsByState } from "@/data/spots";
import LegendPanel from "@/components/LegendPanel";
import StateExplorer from "@/components/StateExplorer";
import { DISTRICT_GEOJSON } from "@/lib/geo";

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
  const districtGeojson = DISTRICT_GEOJSON[slug];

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

      <div className="grid lg:grid-cols-[260px_1fr] gap-6">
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

        <StateExplorer
          spots={spots}
          stateSlug={state.slug}
          districtGeojson={districtGeojson}
        />
      </div>
    </div>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Mountain,
  Plane,
  Train,
  Car,
  Share2,
} from "lucide-react";
import { getNepalProvince } from "@/data/nepal-provinces";
import { getNepalSpot, NEPAL_SPOTS } from "@/data/nepal-spots";
import ClientMap from "@/components/ClientMap";
import { spotMarker } from "@/lib/markers";
import { LANDFORM_META } from "@/lib/landforms";
import { NEPAL_DISTRICT_GEOJSON } from "@/lib/geo";
import AddToTrekList from "@/components/AddToTrekList";

export function generateStaticParams() {
  return NEPAL_SPOTS.map((s) => ({ slug: s.stateSlug, spotSlug: s.slug }));
}

export default async function NepalSpotPage({
  params,
}: {
  params: Promise<{ slug: string; spotSlug: string }>;
}) {
  const { slug, spotSlug } = await params;
  const province = getNepalProvince(slug);
  const spot = getNepalSpot(slug, spotSlug);
  if (!province || !spot) notFound();

  const meta = LANDFORM_META[spot.kind];
  const districtGeojson = NEPAL_DISTRICT_GEOJSON[slug];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Link
        href={`/nepal/${province.slug}`}
        className="inline-flex items-center gap-2 text-muted hover:text-white text-sm mb-4 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to {province.name}
      </Link>

      <div className="bg-card border border-border rounded-2xl overflow-hidden mb-8">
        <div
          className="h-40 flex items-end p-6"
          style={{
            background: `linear-gradient(135deg, ${meta.color}66, ${meta.color}11)`,
          }}
        >
          <div className="flex items-center gap-3">
            <span
              className="w-3 h-3 rounded-full"
              style={{ background: meta.color }}
            />
            <span className="text-sm uppercase tracking-wider text-white/90 font-semibold">
              {meta.label.slice(0, -1)}
            </span>
          </div>
        </div>
        <div className="p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              {spot.name}
            </h1>
            <div className="flex items-center gap-4 text-sm text-muted flex-wrap">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                {province.name}
              </span>
              <span className="flex items-center gap-1.5">
                <Mountain className="w-4 h-4" />
                {spot.altitudeMeters ? `${spot.altitudeMeters} m` : "Low altitude"}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                Best: {spot.bestMonths.join(", ")}
              </span>
              <span className="px-2 py-0.5 bg-warning/10 text-warning rounded-full text-xs font-medium">
                {spot.difficulty}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <AddToTrekList spotSlug={spot.slug} stateSlug={province.slug} />
            <button
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-card-hover hover:bg-border text-white text-sm font-medium border border-border transition"
              aria-label="Share"
            >
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-6 mb-10">
        <div className="space-y-6">
          <section className="bg-card border border-border rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-white mb-3">
              About this place
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              {spot.description}
            </p>
          </section>

          {districtGeojson && (
            <section>
              <h2 className="text-lg font-semibold text-white mb-3">
                Pinpoint on map
              </h2>
              <ClientMap
                geojsonUrl={districtGeojson}
                nameProp="district"
                markers={[spotMarker(spot, "/nepal")]}
                height="380px"
              />
            </section>
          )}

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">Photos</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {spot.photos.map((url, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={url}
                  alt={`${spot.name} photo ${i + 1}`}
                  className="w-full h-56 object-cover rounded-xl border border-border"
                />
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="bg-card border border-border rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">
              How to reach
            </h3>
            <ul className="space-y-3 text-sm">
              {spot.transport.airport && (
                <li className="flex items-start gap-3">
                  <Plane className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-xs uppercase text-muted">Airport</div>
                    <div className="text-foreground">
                      {spot.transport.airport}
                    </div>
                  </div>
                </li>
              )}
              {spot.transport.railway && (
                <li className="flex items-start gap-3">
                  <Train className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-xs uppercase text-muted">Railway</div>
                    <div className="text-foreground">
                      {spot.transport.railway}
                    </div>
                  </div>
                </li>
              )}
              {spot.transport.road && (
                <li className="flex items-start gap-3">
                  <Car className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-xs uppercase text-muted">Road</div>
                    <div className="text-foreground">
                      {spot.transport.road}
                    </div>
                  </div>
                </li>
              )}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

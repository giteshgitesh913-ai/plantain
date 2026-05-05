import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getNepalProvince } from "@/data/nepal-provinces";
import { getNepalSpot, NEPAL_SPOTS } from "@/data/nepal-spots";
import { getNepalTrek, NEPAL_TREKS } from "@/data/nepal-itineraries";
import TrekPlanner from "@/components/TrekPlanner";

export function generateStaticParams() {
  return NEPAL_TREKS.flatMap((t) => {
    const spot = NEPAL_SPOTS.find((s) => s.slug === t.spotSlug);
    return spot ? [{ slug: spot.stateSlug, spotSlug: spot.slug }] : [];
  });
}

export default async function PlanPage({
  params,
}: {
  params: Promise<{ slug: string; spotSlug: string }>;
}) {
  const { slug, spotSlug } = await params;
  const province = getNepalProvince(slug);
  const spot = getNepalSpot(slug, spotSlug);
  const trek = getNepalTrek(spotSlug);

  if (!province || !spot || !trek) notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <Link
        href={`/nepal/${province.slug}/${spot.slug}`}
        className="inline-flex items-center gap-2 text-muted hover:text-white text-sm mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to {spot.name}
      </Link>

      <TrekPlanner trek={trek} />
    </div>
  );
}

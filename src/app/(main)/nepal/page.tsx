"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { NEPAL_PROVINCES } from "@/data/nepal-provinces";
import { NEPAL_SPOTS } from "@/data/nepal-spots";
import ClientMap from "@/components/ClientMap";
import NepalSearch from "@/components/NepalSearch";
import { NEPAL_PROVINCES_GEOJSON, nepalProvinceNameToSlug } from "@/lib/geo";

export default function NepalPage() {
  const spotsByProvince = NEPAL_PROVINCES.map((p) => ({
    province: p,
    count: NEPAL_SPOTS.filter((sp) => sp.stateSlug === p.slug).length,
  }));
  const liveSlugs = new Set(
    spotsByProvince.filter((s) => s.count > 0).map((s) => s.province.slug)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-4 flex items-center gap-2 text-sm">
        <Link href="/explore" className="text-muted hover:text-white transition">
          India
        </Link>
        <span className="text-muted">·</span>
        <span className="text-primary font-medium">Nepal</span>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
          Explore Nepal
        </h1>
        <p className="text-muted">
          Click a province to open its trail map — eight of the world&apos;s
          fourteen 8,000 m peaks.
        </p>
      </div>

      <div className="mb-6">
        <NepalSearch />
      </div>

      <div className="mb-10">
        <ClientMap
          geojsonUrl={NEPAL_PROVINCES_GEOJSON}
          nameProp="province"
          height="600px"
          getFeatureHref={(name) => {
            const slug = nepalProvinceNameToSlug(name);
            if (!slug) return null;
            return liveSlugs.has(slug) ? `/nepal/${slug}` : null;
          }}
        />
      </div>

      <h2 className="text-xl font-semibold text-white mb-4">Provinces</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {spotsByProvince.map(({ province, count }, i) => {
          const live = liveSlugs.has(province.slug);
          return (
            <Link
              key={province.slug}
              href={`/nepal/${province.slug}`}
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
                      {province.name}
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
                    {province.tagline}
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

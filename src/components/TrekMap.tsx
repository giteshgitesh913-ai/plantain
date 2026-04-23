"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type {
  Map as LeafletMap,
  GeoJSON as LGeoJSON,
  LayerGroup,
  Path,
} from "leaflet";
import { Loader2 } from "lucide-react";
import type { TrekMarker } from "@/lib/markers";

type Props = {
  geojsonUrl: string;
  nameProp: string;
  getFeatureHref?: (name: string) => string | null;
  onFeatureSelect?: (name: string) => void;
  isFeatureActive?: (name: string) => boolean;
  activeKey?: string | null;
  markers?: TrekMarker[];
  height?: string;
  showLabels?: boolean;
};

const PALETTE = [
  "#ff4d4f", "#ff7a00", "#ffc53d", "#ffe53d", "#a0e300",
  "#22c55e", "#00d084", "#00c2c7", "#00b4ff", "#4f7cff",
  "#8a5cff", "#c44dff", "#ff4db8", "#ff5e7a", "#ff9a3d",
];

function hashIndex(key: string, mod: number) {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) | 0;
  return Math.abs(h) % mod;
}

export default function TrekMap({
  geojsonUrl,
  nameProp,
  getFeatureHref,
  onFeatureSelect,
  isFeatureActive,
  activeKey,
  markers = [],
  height = "500px",
  showLabels = true,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const polyLayerRef = useRef<LGeoJSON | null>(null);
  const markerLayerRef = useRef<LayerGroup | null>(null);
  const onSelectRef = useRef(onFeatureSelect);
  const activeRef = useRef(isFeatureActive);
  const hrefRef = useRef(getFeatureHref);
  onSelectRef.current = onFeatureSelect;
  activeRef.current = isFeatureActive;
  hrefRef.current = getFeatureHref;
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const [{ default: L }, res] = await Promise.all([
        import("leaflet"),
        fetch(geojsonUrl),
      ]);
      if (cancelled) return;
      const geojson = await res.json();
      if (cancelled || !containerRef.current) return;

      if (!mapRef.current) {
        mapRef.current = L.map(containerRef.current, {
          zoomControl: true,
          scrollWheelZoom: false,
          attributionControl: false,
          zoomSnap: 0.25,
          minZoom: 3,
          maxZoom: 12,
        });
      }

      const map = mapRef.current!;

      polyLayerRef.current?.remove();

      const gj = L.geoJSON(geojson, {
        style: (feature) => {
          const name = (feature?.properties?.[nameProp] ?? "") as string;
          const href = hrefRef.current?.(name) ?? null;
          const interactive = hrefRef.current
            ? !!href
            : !!onSelectRef.current;
          const active = activeRef.current?.(name) ?? false;
          return {
            fillColor: PALETTE[hashIndex(name, PALETTE.length)],
            color: "#ffffff",
            weight: active ? 2.8 : 1.6,
            fillOpacity: active ? 1 : interactive ? 1 : 0.35,
          };
        },
        onEachFeature: (feature, layer) => {
          const name = feature?.properties?.[nameProp] ?? "";
          if (showLabels && name) {
            layer.bindTooltip(name, {
              permanent: true,
              direction: "center",
              className: "map-region-label",
            });
          }

          const href = hrefRef.current?.(name) ?? null;
          const interactive = hrefRef.current
            ? !!href
            : !!onSelectRef.current;
          if (interactive) {
            const path = layer as Path;
            layer.on("mouseover", () => {
              path.setStyle({ weight: 2.4, color: "#ffffff", fillOpacity: 1 });
              path.bringToFront();
            });
            layer.on("mouseout", () => {
              gj.resetStyle(path);
            });
            layer.on("click", () => {
              const cb = onSelectRef.current;
              const h = hrefRef.current?.(name) ?? null;
              if (cb) cb(name);
              else if (h) router.push(h);
            });
            const el = (path as unknown as { getElement?: () => HTMLElement })
              .getElement?.();
            if (el) el.style.cursor = "pointer";
          }
        },
      }).addTo(map);
      polyLayerRef.current = gj;

      map.fitBounds(gj.getBounds(), { padding: [18, 18] });

      if (!markerLayerRef.current) {
        markerLayerRef.current = L.layerGroup().addTo(map);
      } else {
        markerLayerRef.current.clearLayers();
      }

      markers.forEach((m) => {
        const icon = L.divIcon({
          className: "",
          html: `<div class="trek-pin" style="background:${m.color};"></div>`,
          iconSize: [26, 32],
          iconAnchor: [13, 32],
        });
        const mk = L.marker(m.coords, { icon }).addTo(markerLayerRef.current!);
        mk.bindTooltip(m.title, { direction: "top", offset: [0, -26] });
        if (m.href) mk.on("click", () => router.push(m.href!));
      });

      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geojsonUrl, nameProp, JSON.stringify(markers.map((m) => m.id))]);

  useEffect(() => {
    polyLayerRef.current?.resetStyle();
  }, [activeKey]);

  useEffect(() => {
    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
      polyLayerRef.current = null;
      markerLayerRef.current = null;
    };
  }, []);

  return (
    <div
      className="w-full rounded-2xl overflow-hidden border border-border relative"
      style={{ height, background: "#0b1712" }}
    >
      <div ref={containerRef} className="w-full h-full" />
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-sm text-muted text-sm gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-primary" />
          Loading map…
        </div>
      )}
    </div>
  );
}

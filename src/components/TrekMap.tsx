"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import type { Map as LeafletMap, LayerGroup } from "leaflet";
import type { TrekMarker } from "@/lib/markers";

type Props = {
  center: [number, number];
  zoom: number;
  markers: TrekMarker[];
  height?: string;
  minZoom?: number;
  maxZoom?: number;
};

export default function TrekMap({
  center,
  zoom,
  markers,
  height = "500px",
  minZoom = 4,
  maxZoom = 12,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const layerRef = useRef<LayerGroup | null>(null);
  const router = useRouter();

  // Init map once
  useEffect(() => {
    let cancelled = false;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !containerRef.current || mapRef.current) return;

      const map = L.map(containerRef.current, {
        center,
        zoom,
        minZoom,
        maxZoom,
        zoomControl: true,
        scrollWheelZoom: true,
      });

      L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          maxZoom: 19,
        }
      ).addTo(map);

      mapRef.current = map;
      layerRef.current = L.layerGroup().addTo(map);
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update markers when data changes
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !mapRef.current || !layerRef.current) return;

      layerRef.current.clearLayers();

      markers.forEach((m) => {
        const icon = L.divIcon({
          className: "",
          html: `<div class="trek-pin" style="background:${m.color};"></div>`,
          iconSize: [28, 36],
          iconAnchor: [14, 36],
          popupAnchor: [0, -30],
        });

        const marker = L.marker(m.coords, { icon }).addTo(layerRef.current!);

        const popup = `
          <div style="min-width:180px">
            <div style="font-weight:600;color:#fff;font-size:14px;margin-bottom:4px">${escapeHtml(
              m.title
            )}</div>
            ${
              m.subtitle
                ? `<div style="color:#7c8f86;font-size:12px;margin-bottom:8px">${escapeHtml(
                    m.subtitle
                  )}</div>`
                : ""
            }
            ${
              m.href
                ? `<a href="${m.href}" style="color:#10b981;font-size:13px;font-weight:500">View details →</a>`
                : ""
            }
          </div>
        `;
        marker.bindPopup(popup);

        if (m.href) {
          marker.on("click", () => {
            router.push(m.href!);
          });
        }
      });

      // Fit bounds if markers span a wide area
      if (markers.length > 1) {
        const bounds = L.latLngBounds(markers.map((m) => m.coords));
        mapRef.current.fitBounds(bounds, { padding: [40, 40], maxZoom: zoom + 2 });
      } else {
        mapRef.current.setView(center, zoom);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [markers, center, zoom, router]);

  return (
    <div
      ref={containerRef}
      className="w-full rounded-2xl overflow-hidden border border-border"
      style={{ height }}
    />
  );
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[c];
  });
}

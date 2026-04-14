"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const TrekMap = dynamic(() => import("@/components/TrekMap"), {
  ssr: false,
  loading: () => (
    <div
      className="w-full rounded-2xl border border-border bg-card flex items-center justify-center"
      style={{ height: "500px" }}
    >
      <div className="flex flex-col items-center gap-3 text-muted">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
        <span className="text-sm">Loading map…</span>
      </div>
    </div>
  ),
});

export default TrekMap;

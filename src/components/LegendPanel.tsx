import { LANDFORM_META, LANDFORM_ORDER } from "@/lib/landforms";

type Props = {
  available?: string[];
  compact?: boolean;
};

export default function LegendPanel({ available, compact }: Props) {
  const keys = available
    ? LANDFORM_ORDER.filter((k) => available.includes(k))
    : LANDFORM_ORDER;

  return (
    <div
      className={`bg-card border border-border rounded-2xl ${
        compact ? "p-4" : "p-5"
      }`}
    >
      <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">
        Pin Colours by Landform
      </h3>
      <ul className="space-y-2">
        {keys.map((k) => {
          const meta = LANDFORM_META[k];
          return (
            <li key={k} className="flex items-center gap-3 text-sm">
              <span
                className="w-4 h-4 rounded-full ring-2 ring-white/10"
                style={{ background: meta.color }}
              />
              <span className="text-foreground">{meta.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

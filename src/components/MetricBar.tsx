import { useEffect, useState } from "react";

type Props = {
  label: string;
  value: number;
  suffix?: string;
  colorClass?: string;
};

export function MetricBar({
  label,
  value,
  suffix = "%",
  colorClass = "from-violet-400 to-fuchsia-400",
}: Props) {
  const [w, setW] = useState(0);

  useEffect(() => {
    const t = requestAnimationFrame(() => setW(Math.min(100, Math.max(0, value))));
    return () => cancelAnimationFrame(t);
  }, [value]);

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-xs font-medium uppercase tracking-wider text-mist-500">
          {label}
        </span>
        <span className="font-mono text-sm tabular-nums text-mist-300">
          {value}
          {suffix}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-ink-900 ring-1 ring-white/5">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${colorClass} transition-[width] duration-700 ease-out`}
          style={{ width: `${w}%` }}
        />
      </div>
    </div>
  );
}

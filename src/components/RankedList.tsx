import type { RankedItem } from "@/utils/aggregateCrowd";

type Props = {
  title: string;
  items: RankedItem[];
  emptyHint: string;
  accent?: string;
};

export function RankedList({
  title,
  items,
  emptyHint,
  accent = "from-violet-400/80 to-fuchsia-500/70",
}: Props) {
  const max = items[0]?.count ?? 1;

  return (
    <div className="space-y-4">
      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-500">
        {title}
      </h3>
      {items.length === 0 ? (
        <p className="text-sm leading-relaxed text-mist-600">{emptyHint}</p>
      ) : (
        <ul className="space-y-3">
          {items.map((item, i) => {
            const pct = Math.round((item.count / max) * 100);
            return (
              <li key={item.name} className="space-y-1.5">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="truncate font-medium text-mist-200">
                    <span className="mr-2 font-mono text-xs text-mist-600">{i + 1}</span>
                    {item.name}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-mist-500">{item.count}</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-ink-900">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${accent} transition-all duration-500`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

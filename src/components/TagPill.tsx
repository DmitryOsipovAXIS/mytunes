type Props = { children: string; tone?: "neutral" | "accent" };

export function TagPill({ children, tone = "neutral" }: Props) {
  const styles =
    tone === "accent"
      ? "bg-cyan-500/15 text-cyan-200/95 ring-cyan-400/25"
      : "bg-white/5 text-mist-400 ring-white/10";
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ${styles}`}
    >
      {children}
    </span>
  );
}

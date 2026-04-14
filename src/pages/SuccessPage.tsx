import { Button } from "@/components/Button";
import { TagPill } from "@/components/TagPill";
import { useCrowd } from "@/context/CrowdContext";

type Props = {
  onViewDj: () => void;
  onHome: () => void;
};

const CELEBRATION_TAGS = ["energetic", "groovy", "late-night", "danceable"];

export function SuccessPage({ onViewDj, onHome }: Props) {
  const { lastSubmitted } = useCrowd();
  const tags = [
    ...new Set([...(lastSubmitted?.vibeTags ?? []), ...CELEBRATION_TAGS]),
  ].slice(0, 6);

  return (
    <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
      <div
        className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-400/25 to-cyan-500/20 ring-1 ring-emerald-400/30 shadow-lg shadow-emerald-900/20"
        aria-hidden
      >
        <svg
          className="h-10 w-10 text-emerald-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
        </svg>
      </div>

      <p className="font-mono text-xs uppercase tracking-[0.35em] text-emerald-400/90">
        Locked in
      </p>
      <h2 className="mt-3 max-w-md font-display text-3xl text-white sm:text-4xl">
        Added to tonight&apos;s crowd
      </h2>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-mist-400 sm:text-base">
        {lastSubmitted
          ? `${lastSubmitted.name}, your vibe is in the mix. The DJ sees it live — no extra apps, no noise.`
          : "Your vibe has been added to tonight's crowd. The DJ sees it live — no extra apps, no noise."}
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {tags.map((t) => (
          <TagPill key={t} tone="accent">
            {t}
          </TagPill>
        ))}
      </div>

      <div className="mt-12 flex w-full max-w-sm flex-col gap-3 sm:flex-row sm:justify-center">
        <Button variant="primary" className="min-h-12 flex-1 sm:flex-none sm:px-8" onClick={onViewDj}>
          View DJ dashboard
        </Button>
        <Button variant="ghost" className="min-h-12 flex-1 sm:flex-none" onClick={onHome}>
          Back to welcome
        </Button>
      </div>
    </div>
  );
}

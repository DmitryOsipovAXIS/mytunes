import { Button } from "@/components/Button";

type Props = {
  onJoinGuest: () => void;
  onOpenDj: () => void;
};

export function LandingPage({ onJoinGuest, onOpenDj }: Props) {
  return (
    <div className="flex flex-1 flex-col justify-center py-10 sm:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.35em] text-cyan-400/80">
          Live taste · Real room
        </p>
        <h1 className="font-display text-5xl leading-[1.05] text-white sm:text-6xl md:text-7xl">
          Let the crowd
          <span className="block bg-gradient-to-r from-violet-200 via-fuchsia-200 to-cyan-200 bg-clip-text text-transparent">
            shape the night
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-mist-400 sm:text-lg">
          Guests share their vibe in seconds. You see who is actually in front of you — not a generic
          playlist — and adapt the set with confidence.
        </p>

        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Button
            variant="primary"
            className="min-h-12 px-8 text-base"
            onClick={onJoinGuest}
          >
            Join as guest
          </Button>
          <Button
            variant="secondary"
            className="min-h-12 px-8 text-base"
            onClick={onOpenDj}
          >
            Open DJ dashboard
          </Button>
        </div>

        <div className="mt-14 grid gap-4 text-left sm:grid-cols-3">
          {[
            {
              t: "Tap in",
              d: "Pick a vibe card. No accounts, no friction — this is a demo flow.",
            },
            {
              t: "Signal lands",
              d: "Taste, tags, and energy merge into one live crowd profile.",
            },
            {
              t: "You steer",
              d: "Read the room at a glance and choose direction, not guesswork.",
            },
          ].map((s) => (
            <div
              key={s.t}
              className="rounded-2xl border border-white/5 bg-ink-900/40 p-4 backdrop-blur-sm transition-colors hover:border-white/10"
            >
              <p className="text-sm font-semibold text-white">{s.t}</p>
              <p className="mt-2 text-xs leading-relaxed text-mist-500">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

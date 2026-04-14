import { AnimatedNumber } from "@/components/AnimatedNumber";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { MetricBar } from "@/components/MetricBar";
import { RankedList } from "@/components/RankedList";
import { TagPill } from "@/components/TagPill";
import { useCrowd } from "@/context/CrowdContext";

type Props = {
  onBack: () => void;
};

export function DjDashboardPage({ onBack }: Props) {
  const { analytics, submittedGuests, resetDemo } = useCrowd();
  const { guestCount } = analytics;

  return (
    <div className="flex flex-1 flex-col gap-8 py-6 lg:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet-300/80">
            Live overview
          </p>
          <h2 className="mt-1 font-display text-3xl text-white sm:text-4xl">Crowd intelligence</h2>
          <p className="mt-2 max-w-xl text-sm text-mist-500">
            Aggregated from everyone who joined — demo data, real feeling. Tune the set to the people
            in front of you.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" className="text-xs sm:text-sm" onClick={onBack}>
            ← Welcome
          </Button>
          <Button variant="ghost" className="text-xs sm:text-sm" onClick={resetDemo}>
            Reset demo
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-mist-500">
            Guests connected
          </p>
          <p className="mt-3 font-display text-5xl text-white sm:text-6xl">
            <AnimatedNumber value={guestCount} className="text-white" />
          </p>
          <p className="mt-2 text-sm text-mist-500">
            Unique profiles in tonight&apos;s blend (mocked for this prototype).
          </p>
          {submittedGuests.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/5 pt-6">
              {submittedGuests.map((g) => (
                <span
                  key={g.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs text-mist-300 ring-1 ring-white/10"
                >
                  <span aria-hidden>{g.avatar}</span>
                  {g.name}
                </span>
              ))}
            </div>
          )}
        </Card>

        <Card className="lg:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-mist-500">
            Crowd read
          </p>
          <p className="mt-3 text-base leading-relaxed text-mist-200 sm:text-lg">
            {analytics.crowdSummary}
          </p>
          <div className="mt-6 rounded-xl bg-ink-900/60 p-4 ring-1 ring-white/5">
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400/80">
              Suggested set direction
            </p>
            <p className="mt-2 text-sm leading-relaxed text-mist-300">{analytics.setDirection}</p>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <RankedList
            title="Top artists"
            items={analytics.topArtists}
            emptyHint="Join guests to surface recurring artists."
            accent="from-violet-400/90 to-indigo-500/70"
          />
        </Card>
        <Card>
          <RankedList
            title="Genre weight"
            items={analytics.topGenres}
            emptyHint="Genres will stack as more vibes land."
            accent="from-cyan-400/80 to-teal-500/60"
          />
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-500">
            Crowd metrics
          </h3>
          <p className="mt-1 text-xs text-mist-600">
            Averages across the room — presentation-friendly scores, not scientific claims.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <MetricBar
              label="Crowd energy"
              value={analytics.avgEnergy}
              colorClass="from-amber-400 to-orange-500"
            />
            <MetricBar
              label="Danceability"
              value={analytics.avgDanceability}
              colorClass="from-fuchsia-400 to-violet-500"
            />
            <MetricBar
              label="Familiarity appetite"
              value={analytics.avgFamiliarity}
              colorClass="from-cyan-400 to-sky-500"
            />
            <MetricBar
              label="Discovery openness"
              value={analytics.avgDiscoveryOpenness}
              colorClass="from-emerald-400 to-teal-500"
            />
          </div>
        </Card>

        <Card>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-500">
            Vibe tags
          </h3>
          {analytics.dominantVibeTags.length === 0 ? (
            <p className="mt-4 text-sm text-mist-600">Tags appear as guests share moods.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {analytics.dominantVibeTags.slice(0, 6).map((v) => (
                <li
                  key={v.name}
                  className="flex items-center justify-between text-sm text-mist-300"
                >
                  <TagPill>{v.name}</TagPill>
                  <span className="font-mono text-xs text-mist-600">{v.count}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card>
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-500">
          Suggested anchors
        </h3>
        <p className="mt-1 text-xs text-mist-600">
          Tracks that keep showing up — use as mix anchors or bridges.
        </p>
        {analytics.suggestedTracks.length === 0 ? (
          <p className="mt-6 text-sm text-mist-600">Nothing here yet. Invite a few more vibes.</p>
        ) : (
          <ol className="mt-6 grid gap-3 sm:grid-cols-2">
            {analytics.suggestedTracks.map((t, i) => (
              <li
                key={t}
                className="flex items-start gap-3 rounded-xl bg-ink-900/50 p-3 ring-1 ring-white/5"
              >
                <span className="mt-0.5 font-mono text-xs text-mist-600">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm text-mist-200">{t}</span>
              </li>
            ))}
          </ol>
        )}
      </Card>
    </div>
  );
}

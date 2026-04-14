import { AvatarBubble } from "@/components/AvatarBubble";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { TagPill } from "@/components/TagPill";
import { MOCK_GUESTS } from "@/data/mockGuests";
import { useCrowd } from "@/context/CrowdContext";
import type { GuestProfile } from "@/types/guest";

type Props = {
  selected: GuestProfile | null;
  onSelect: (g: GuestProfile) => void;
  onExitToWelcome: () => void;
  onDeselect: () => void;
  onSent: () => void;
};

export function GuestJoinPage({
  selected,
  onSelect,
  onExitToWelcome,
  onDeselect,
  onSent,
}: Props) {
  const { submittedGuests, submitGuest } = useCrowd();
  const alreadyIn = selected ? submittedGuests.some((g) => g.id === selected.id) : false;

  if (!selected) {
    return (
      <div className="flex flex-1 flex-col py-6 sm:py-10">
        <div className="mb-8 max-w-xl">
          <button
            type="button"
            onClick={onExitToWelcome}
            className="mb-4 text-sm text-mist-500 transition-colors hover:text-white"
          >
            ← Back
          </button>
          <h2 className="font-display text-3xl text-white sm:text-4xl">Choose your vibe</h2>
          <p className="mt-2 text-sm text-mist-500 sm:text-base">
            Select a guest card — each one stands for a music persona for this demo.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_GUESTS.map((g) => {
            const inRoom = submittedGuests.some((s) => s.id === g.id);
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => onSelect(g)}
                className="group text-left"
              >
                <Card
                  hover
                  className="flex h-full flex-row items-center gap-4 p-4 sm:flex-col sm:items-start sm:p-6"
                >
                  <AvatarBubble guest={g} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-lg font-semibold text-white">{g.name}</p>
                      {inRoom && (
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-300/90 ring-1 ring-emerald-400/25">
                          In the room
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-mist-500">{g.genres.join(" · ")}</p>
                  </div>
                </Card>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col py-6 sm:py-10">
      <button
        type="button"
        onClick={onDeselect}
        className="mb-6 w-fit text-sm text-mist-500 transition-colors hover:text-white"
      >
        ← Choose someone else
      </button>

      <div className="mx-auto w-full max-w-lg">
        <Card className="overflow-hidden p-0 ring-white/10">
          <div className="bg-gradient-to-br from-violet-600/20 via-transparent to-cyan-600/15 p-6 sm:p-8">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
              <AvatarBubble guest={selected} size="lg" />
              <div className="flex-1 text-center sm:text-left">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-mist-500">
                  Your demo profile
                </p>
                <h2 className="mt-1 font-display text-3xl text-white">{selected.name}</h2>
                <p className="mt-2 text-sm text-mist-400">{selected.genres.join(" · ")}</p>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-mist-500">
                  Artists on repeat
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-mist-200">
                  {selected.topArtists.map((a) => (
                    <li key={a} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-cyan-400/80" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-mist-500">
                  Tracks you’d fight for
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-mist-200">
                  {selected.topTracks.map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-fuchsia-400/80" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-mist-500">
                  Mood tags
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.vibeTags.map((tag) => (
                    <TagPill key={tag} tone="accent">
                      {tag}
                    </TagPill>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 bg-ink-900/50 p-6 sm:p-8">
            {alreadyIn ? (
              <p className="mb-4 text-center text-sm text-amber-200/90">
                You’re already in tonight’s blend. Pick another guest to add a new signal.
              </p>
            ) : null}
            <Button
              variant="primary"
              className="w-full min-h-12 text-base"
              disabled={alreadyIn}
              onClick={() => {
                submitGuest(selected);
                onSent();
              }}
            >
              Send my vibe to the DJ
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

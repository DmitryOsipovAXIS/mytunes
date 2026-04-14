import { Button } from "@/components/Button";

type AppMode = "guest" | "dj";

type Props = {
  mode: AppMode;
  onModeChange: (m: AppMode) => void;
};

export function AppHeader({ mode, onModeChange }: Props) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <img
          src="/mytunes-logo.png"
          alt="MyTunes — Vibe to yours"
          className="h-11 w-auto max-h-[52px] max-w-[min(100%,240px)] object-contain object-left sm:h-[52px]"
          width={240}
          height={52}
          decoding="async"
        />
        <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-mist-500 ring-1 ring-white/10">
          Demo
        </span>
      </div>

      <div
        className="flex w-full rounded-full bg-ink-900/80 p-1 ring-1 ring-white/10 sm:w-auto"
        role="tablist"
        aria-label="Demo mode"
      >
        <Button
          variant="ghost"
          className={`flex-1 rounded-full px-4 py-2 text-xs sm:flex-none sm:text-sm ${
            mode === "guest"
              ? "bg-white/10 text-white ring-1 ring-white/15"
              : "text-mist-500"
          }`}
          onClick={() => onModeChange("guest")}
        >
          Guest
        </Button>
        <Button
          variant="ghost"
          className={`flex-1 rounded-full px-4 py-2 text-xs sm:flex-none sm:text-sm ${
            mode === "dj"
              ? "bg-white/10 text-white ring-1 ring-white/15"
              : "text-mist-500"
          }`}
          onClick={() => onModeChange("dj")}
        >
          DJ
        </Button>
      </div>
    </header>
  );
}

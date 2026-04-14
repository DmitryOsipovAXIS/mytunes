import type { GuestProfile } from "@/types/guest";

const gradients: Record<string, string> = {
  emma: "from-sky-400/30 to-fuchsia-500/25",
  lucas: "from-violet-500/35 to-cyan-400/20",
  sara: "from-rose-400/30 to-amber-400/20",
  daniel: "from-indigo-500/35 to-slate-400/20",
  nina: "from-emerald-400/25 to-violet-500/30",
};

type Props = {
  guest: GuestProfile;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "h-11 w-11 text-lg",
  md: "h-14 w-14 text-2xl",
  lg: "h-20 w-20 text-4xl",
};

export function AvatarBubble({ guest, size = "md" }: Props) {
  const g = gradients[guest.id] ?? "from-white/20 to-white/5";
  return (
    <div
      className={`
        flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${g}
        ring-1 ring-white/15 shadow-inner ${sizes[size]}
      `}
      aria-hidden
    >
      <span className="select-none drop-shadow-sm">{guest.avatar}</span>
    </div>
  );
}

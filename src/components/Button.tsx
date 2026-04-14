import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-violet-500/90 to-fuchsia-500/85 text-white shadow-lg shadow-violet-900/40 hover:shadow-violet-800/50 hover:brightness-105 active:scale-[0.98]",
  secondary:
    "bg-ink-800 text-mist-200 ring-1 ring-white/10 hover:bg-ink-700 hover:ring-white/15 active:scale-[0.98]",
  ghost:
    "text-mist-400 hover:text-white hover:bg-white/5 active:scale-[0.98]",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: Props) {
  return (
    <button
      type="button"
      className={`
        inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold
        tracking-tight transition-all duration-200 disabled:pointer-events-none disabled:opacity-40
        ${variants[variant]}
        ${className}
      `}
      {...rest}
    >
      {children}
    </button>
  );
}

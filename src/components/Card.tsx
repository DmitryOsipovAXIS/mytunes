import type { HTMLAttributes, ReactNode } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  hover?: boolean;
};

export function Card({ children, className = "", hover = false, ...rest }: Props) {
  return (
    <div
      className={`
        rounded-2xl bg-ink-850/80 p-5 shadow-card ring-1 ring-white/[0.06] backdrop-blur-md
        transition-all duration-300
        ${hover ? "hover:-translate-y-0.5 hover:shadow-card-hover hover:ring-white/10" : ""}
        ${className}
      `}
      {...rest}
    >
      {children}
    </div>
  );
}

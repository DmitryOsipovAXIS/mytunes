import type { ReactNode } from "react";

type Props = { screenKey: string; children: ReactNode; className?: string };

export function PageTransition({ screenKey, children, className = "" }: Props) {
  return (
    <div
      key={screenKey}
      className={`animate-fade-up opacity-0 [animation-fill-mode:forwards] ${className}`}
    >
      {children}
    </div>
  );
}

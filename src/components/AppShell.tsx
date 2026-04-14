import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
};

export function AppShell({ children, header, footer }: Props) {
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-ink-950 text-mist-400">
      <div className="pointer-events-none fixed inset-0 bg-glow-radial" />
      <div className="pointer-events-none fixed inset-0 bg-glow-mesh opacity-90" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(15,23,42,0.4),transparent_55%)]" />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        {header}
        <main className="flex flex-1 flex-col">{children}</main>
        {footer}
      </div>
    </div>
  );
}

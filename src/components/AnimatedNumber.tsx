import { useEffect, useRef, useState } from "react";

type Props = { value: number; durationMs?: number; className?: string };

export function AnimatedNumber({ value, durationMs = 600, className = "" }: Props) {
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(value);

  useEffect(() => {
    const start = performance.now();
    const from = fromRef.current;
    let frame: number;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - (1 - t) ** 3;
      setDisplay(Math.round(from + (value - from) * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
      else fromRef.current = value;
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, durationMs]);

  return <span className={`tabular-nums ${className}`}>{display}</span>;
}

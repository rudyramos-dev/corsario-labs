"use client";

import { useEffect, useRef, useState } from "react";

type CounterProps = {
  /** Valor numérico objetivo. */
  value: number;
  /** Texto antes del número (p. ej. sin uso normalmente). */
  prefix?: string;
  /** Texto después del número (p. ej. "+", "%"). */
  suffix?: string;
  className?: string;
};

export function Counter({ value, prefix = "", suffix = "", className = "" }: CounterProps) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const duracion = 1400;
            const inicio = performance.now();
            const tick = (ahora: number) => {
              const t = Math.min(1, (ahora - inicio) / duracion);
              // easeOutExpo para un frenado elegante.
              const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
              setDisplay(Math.round(eased * value));
              if (t < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

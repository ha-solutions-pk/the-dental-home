"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { stats } from "@/lib/content";

/**
 * Animated count-up stats. Safety first:
 * - The server renders the FINAL values, so without JS the numbers are
 *   already correct and fully visible.
 * - JS only animates from 0 when the band scrolls into view (once).
 * - Under prefers-reduced-motion the numbers never animate — they stay at
 *   their final values.
 */
function CountUp({
  value,
  decimals = 0,
  started,
}: {
  value: number;
  decimals?: number;
  started: boolean;
}) {
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    if (!started) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const duration = 1200;
    setCurrent(0);
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCurrent(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, value]);

  return (
    <>
      {current.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
    </>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setStarted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setStarted(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="border-y border-plum-100 bg-plum-50"
      aria-label="The Dental Home in numbers"
    >
      <div
        ref={ref}
        className="container-responsive grid grid-cols-2 gap-x-4 gap-y-8 py-10 md:grid-cols-4"
      >
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={(i % 4) as 0 | 1 | 2 | 3}>
            <div className="border-l-2 border-plum-200 pl-4">
              <p className="text-3xl font-extrabold tabular-nums text-plum-800 md:text-4xl">
                <CountUp
                  value={s.value}
                  decimals={s.decimals ?? 0}
                  started={started}
                />
                {s.suffix}
              </p>
              <p className="mt-1 font-semibold text-ink">{s.label}</p>
              <p className="text-sm text-muted">{s.sub}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

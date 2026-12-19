"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface CountUpProps {
  value: number;
  /** Pre-formatted final value, e.g. "1,500". Rendered on the server and for screen readers. */
  formatted: string;
  locale: string;
  suffix?: string;
  durationMs?: number;
}

/** Animates a number from 0 when it scrolls into view. Server HTML already shows the final value. */
export function CountUp({
  value,
  formatted,
  locale,
  suffix = "",
  durationMs = 1600,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || reducedMotion || !("IntersectionObserver" in window)) return;
    const format = new Intl.NumberFormat(locale);
    let frame = 0;
    node.textContent = format.format(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          node.textContent = format.format(Math.round(value * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = formatted;
    };
  }, [value, formatted, locale, durationMs, reducedMotion]);

  return (
    <>
      <span className="sr-only">
        {formatted}
        {suffix}
      </span>
      <span aria-hidden="true">
        <span ref={ref} className="tabular-nums">
          {formatted}
        </span>
        {suffix}
      </span>
    </>
  );
}

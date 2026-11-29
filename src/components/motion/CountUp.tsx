"use client";

import { useEffect, useRef, useState } from "react";

// Animated number: "500+" counts 0 → 500 (keeping the "+") when it scrolls into view.
// Server-renders the final value (SEO + no-JS), so only the animation is client-side.
export function CountUp({ value, durationMs = 1800 }: { value: string; durationMs?: number }) {
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  const target = match ? Number(match[2]) : NaN;
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || Number.isNaN(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, prefix, , suffix] = match;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / durationMs);
          const eased = 1 - Math.pow(1 - p, 3); // ease-out
          setShown(`${prefix}${Math.round(target * eased)}${suffix}`);
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        setShown(`${prefix}0${suffix}`);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // value is static per render; re-run only if it changes
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}

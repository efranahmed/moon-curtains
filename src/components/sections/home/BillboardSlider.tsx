"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type BillboardSlide = { src: string; alt: string; width: number; height: number };

const FACES = 3; // triangular prism, like a tri-vision billboard
const STEP_MS = 5000;
const TURN_MS = 1100;
const STAGGER_MS = 70;

/**
 * "Tri-vision billboard" hero background: the photo is cut into vertical strips; each strip is
 * a 3D triangular prism carrying one slide per face. Every 5 s all prisms turn 120°, one after
 * another left→right, revealing the next photo.
 * - The first slide is a normal optimised next/image (fast LCP, no-JS fallback); the 3D strips
 *   mount on top once the container is measured.
 * - Reduced-motion users get the first photo only.
 */
export function BillboardSlider({ slides }: { slides: BillboardSlide[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [turn, setTurn] = useState(0); // total 120° steps so far
  const [still, setStill] = useState(false);

  // Measure the hero (strip geometry depends on pixel size).
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const measure = () => setSize({ w: box.clientWidth, h: box.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  // Rotate every 5 s (paused for reduce-motion, or with a single slide).
  useEffect(() => {
    if (still || slides.length < 2 || !size) return;
    const id = window.setInterval(() => setTurn((t) => t + 1), STEP_MS);
    return () => window.clearInterval(id);
  }, [still, slides.length, size]);

  const first = slides[0];
  const strips = size ? (size.w < 640 ? 6 : 10) : 0;
  const stripW = size ? size.w / strips : 0;
  const depth = stripW / (2 * Math.tan(Math.PI / FACES)); // prism apothem

  /** Slide shown on prism face f: the step (turn-1, turn or turn+1) that lands on that face. */
  const slideForFace = (f: number) => {
    for (const t of [turn - 1, turn, turn + 1]) {
      if (((t % FACES) + FACES) % FACES === f) return slides[((t % slides.length) + slides.length) % slides.length];
    }
    return first;
  };

  /** background-size/position reproducing object-cover for strip i of a slide. */
  const coverStyle = (slide: BillboardSlide, i: number) => {
    if (!size) return {};
    const scale = Math.max(size.w / slide.width, size.h / slide.height);
    const bw = slide.width * scale;
    const bh = slide.height * scale;
    const ox = (size.w - bw) / 2;
    const oy = (size.h - bh) / 2;
    return {
      backgroundImage: `url(${slide.src})`,
      backgroundSize: `${bw}px ${bh}px`,
      backgroundPosition: `${ox - i * stripW}px ${oy}px`,
    };
  };

  const activeIndex = ((turn % slides.length) + slides.length) % slides.length;

  return (
    <>
      <div ref={boxRef} aria-hidden className="absolute inset-0 -z-20">
        {/* Base layer: first slide, optimised + priority (LCP). */}
        <Image src={first.src} alt="" fill priority sizes="100vw" className="object-cover" />

        {size && !still && slides.length > 1 && (
          <div className="absolute inset-0 flex">
            {Array.from({ length: strips }, (_, i) => (
              <div key={i} className="relative h-full" style={{ width: stripW, perspective: 1400 }}>
                <div
                  className="absolute inset-0"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: `translateZ(${-depth}px) rotateY(${-turn * (360 / FACES)}deg)`,
                    transition: `transform ${TURN_MS}ms cubic-bezier(0.65, 0, 0.35, 1) ${i * STAGGER_MS}ms`,
                  }}
                >
                  {Array.from({ length: FACES }, (_, f) => (
                    <div
                      key={f}
                      className="absolute inset-0 bg-no-repeat"
                      style={{
                        ...coverStyle(slideForFace(f), i),
                        backfaceVisibility: "hidden",
                        transform: `rotateY(${f * (360 / FACES)}deg) translateZ(${depth}px)`,
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Screen readers: describe the current photo */}
      <p className="sr-only" aria-live="polite">
        {slides[activeIndex].alt}
      </p>

      {slides.length > 1 && (
        <div aria-hidden className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2 lg:bottom-6">
          {slides.map((s, i) => (
            <span
              key={s.src}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === activeIndex ? "w-8 bg-brand-accent" : "w-3 bg-white/60"}`}
            />
          ))}
        </div>
      )}
    </>
  );
}

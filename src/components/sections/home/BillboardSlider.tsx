"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type BillboardSlide = { src: string; alt: string; width: number; height: number };

const FACES = 3; // triangular prism, like a tri-vision billboard
const STRIPS = 12;
const FIRST_TURN_MS = 1200; // first turn right after arrival
const STEP_MS = 5000;
const TURN_MS = 1100;
const STAGGER_MS = 60;
const OVERLAP_PX = 1; // each face is drawn 1px wider on both sides so no gap shows while turning

/**
 * "Tri-vision billboard" hero background.
 * - Idle: one complete, normal photo (no strips, so no seam lines ever).
 * - ~1 s after arrival (photos preloaded), then every 5 s: the photo becomes 12 vertical strips; each strip is a 3D triangular prism that
 *   turns 120° (left→right stagger) to reveal the next photo, then the full photo takes over again.
 *   Strips start and end on exactly the same image as the full photo, so the swap is invisible.
 * - All slides are optimised next/images; the first is priority (LCP). Runs on every device (owner decision).
 */
export function BillboardSlider({ slides }: { slides: BillboardSlide[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [turn, setTurn] = useState(0); // total 120° steps so far
  const [turning, setTurning] = useState(false);
  const [shown, setShown] = useState(0); // full photo on screen (stays under the strips while they turn)
  const [ready, setReady] = useState(false); // strip photos downloaded + decoded
  const turnRef = useRef(0);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => setSize({ w: box.clientWidth, h: box.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  // The strips paint the original files as CSS backgrounds (not the next/image copies), so load
  // them first. Otherwise the first turn shows empty strips and the photo seems to jump.
  useEffect(() => {
    let alive = true;
    const loads = slides.map((s) => {
      const img = new window.Image();
      img.src = s.src;
      return img.decode().catch(() => undefined);
    });
    Promise.all(loads).then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, [slides]);

  // First turn soon after the visitor arrives (always from photo 1), then every 5 s.
  const canRun = ready && size !== null && slides.length > 1;
  useEffect(() => {
    if (!canRun) return;
    let startTimer = 0;
    let doneTimer = 0;
    let id = 0;
    const runTurn = () => {
      setTurning(true); // strips appear showing the current photo (identical to the full image)
      startTimer = window.setTimeout(() => setTurn(++turnRef.current), 50); // next frame: rotate
      doneTimer = window.setTimeout(() => {
        setShown(turnRef.current % slides.length);
        setTurning(false);
      }, 50 + TURN_MS + STAGGER_MS * STRIPS + 150);
    };
    const first = window.setTimeout(() => {
      runTurn();
      id = window.setInterval(runTurn, STEP_MS);
    }, FIRST_TURN_MS);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
      window.clearTimeout(startTimer);
      window.clearTimeout(doneTimer);
    };
  }, [canRun, slides.length]);

  const n = slides.length;
  const mod = (a: number, m: number) => ((a % m) + m) % m;
  const activeIndex = mod(turn, n);
  const stripW = size ? size.w / STRIPS : 0;
  const depth = stripW / (2 * Math.tan(Math.PI / FACES)); // prism apothem

  /** Slide on prism face f: whichever of turn-1 / turn / turn+1 lands on that face. */
  const slideForFace = (f: number) => {
    for (const t of [turn - 1, turn, turn + 1]) if (mod(t, FACES) === f) return slides[mod(t, n)];
    return slides[0];
  };

  /** background-size/position reproducing object-cover (centred) for strip i, incl. overlap. */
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
      backgroundPosition: `${ox - i * stripW + OVERLAP_PX}px ${oy}px`,
    };
  };

  return (
    <>
      <div ref={boxRef} aria-hidden className="absolute inset-0 -z-20">
        {/* Full photos. Only one is visible; it stays under the strips during a turn and
            switches (no transition) once they finish, so the hand-over is seamless. */}
        {slides.map((s, i) => (
          <Image
            key={s.src}
            src={s.src}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover ${i === shown ? "opacity-100" : "opacity-0"}`}
          />
        ))}

        {/* 3D strips: only rendered while a turn is happening. */}
        {size && turning && (
          <div className="absolute inset-0 flex">
            {Array.from({ length: STRIPS }, (_, i) => (
              <div key={i} className="relative h-full" style={{ width: stripW, perspective: 1600 }}>
                <div
                  className="absolute inset-y-0"
                  style={{
                    left: -OVERLAP_PX,
                    right: -OVERLAP_PX,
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

      <p className="sr-only" aria-live="polite">
        {slides[activeIndex].alt}
      </p>

      {n > 1 && (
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

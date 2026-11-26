"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, ZoomInIcon } from "./Icons";

export type LightboxImage = { src: string; alt: string };

type Props = {
  images: LightboxImage[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

const ZOOM = 2.5;

// Full-screen photo viewer.
// - Tap/click toggles 2.5x zoom centred on the tapped point.
// - Zoomed: drag (touch) or move the mouse to pan. Not zoomed: native pinch-zoom still works.
// - Swipe or ←/→ for prev/next, Esc or ✕ to close. Rendered in a portal on <body>.
export function Lightbox({ images, index, onClose, onIndexChange }: Props) {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const stageRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const open = index !== null;
  const count = images.length;

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null || count < 2) return;
      setZoomed(false);
      onIndexChange((index + dir + count) % count);
    },
    [index, count, onIndexChange],
  );

  // Keyboard, scroll lock and focus while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, go]);

  // Reset zoom whenever the photo changes or the viewer closes.
  useEffect(() => setZoomed(false), [index]);

  if (!open) return null;
  const image = images[index];

  /** Pointer position inside the stage, in % (used as the zoom/pan origin). */
  function pointToOrigin(clientX: number, clientY: number) {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return { x: 50, y: 50 };
    const clamp = (v: number) => Math.min(100, Math.max(0, v));
    return { x: clamp(((clientX - rect.left) / rect.width) * 100), y: clamp(((clientY - rect.top) / rect.height) * 100) };
  }

  function onPointerDown(e: React.PointerEvent) {
    drag.current = { x: e.clientX, y: e.clientY, moved: false };
  }

  function onPointerMove(e: React.PointerEvent) {
    const d = drag.current;
    if (zoomed && e.pointerType === "mouse") {
      setOrigin(pointToOrigin(e.clientX, e.clientY)); // desktop: pan follows the mouse
      return;
    }
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) d.moved = true;
    if (zoomed && d.moved) {
      // touch pan: dragging right reveals the left side, so the origin moves the opposite way
      const rect = stageRef.current!.getBoundingClientRect();
      setOrigin((o) => ({
        x: Math.min(100, Math.max(0, o.x - (dx / rect.width) * (100 / (ZOOM - 1)))),
        y: Math.min(100, Math.max(0, o.y - (dy / rect.height) * (100 / (ZOOM - 1)))),
      }));
      d.x = e.clientX;
      d.y = e.clientY;
    }
  }

  function onPointerUp(e: React.PointerEvent) {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!zoomed && d.moved && Math.abs(dx) > 50) {
      go(dx < 0 ? 1 : -1); // swipe
      return;
    }
    if (!d.moved) {
      setOrigin(pointToOrigin(e.clientX, e.clientY));
      setZoomed((z) => !z); // tap / click toggles zoom
    }
  }

  const navBtn =
    "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20 sm:flex";

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[60] flex flex-col bg-black/95">
      <div className="flex items-center justify-between px-4 py-3 text-sm text-white/80">
        <span aria-live="polite">
          {index + 1} / {count}
        </span>
        <span className="hidden items-center gap-1.5 sm:flex">
          <ZoomInIcon className="h-4 w-4" /> Click photo to {zoomed ? "zoom out" : "zoom in"}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
        >
          <CloseIcon className="h-6 w-6" />
        </button>
      </div>

      <div
        ref={stageRef}
        className={`relative flex-1 overflow-hidden ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
        // Zoomed: we handle touch panning. Not zoomed: let the browser do pinch-zoom and vertical scroll.
        style={{ touchAction: zoomed ? "none" : "pan-y pinch-zoom" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
      >
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          quality={90}
          draggable={false}
          className="select-none object-contain transition-transform duration-200 ease-out"
          style={{ transform: `scale(${zoomed ? ZOOM : 1})`, transformOrigin: `${origin.x}% ${origin.y}%` }}
        />
        {count > 1 && (
          <>
            <button type="button" aria-label="Previous photo" onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()} onClick={() => go(-1)} className={`${navBtn} left-4`}>
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <button type="button" aria-label="Next photo" onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()} onClick={() => go(1)} className={`${navBtn} right-4`}>
              <ChevronRightIcon className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      <p className="px-4 py-3 text-center text-sm text-white/70">
        {image.alt}
        <span className="mt-1 block text-xs text-white/40 sm:hidden">
          Tap to {zoomed ? "zoom out" : "zoom in"}
          {count > 1 && !zoomed ? " · swipe for more" : ""}
        </span>
      </p>
    </div>,
    document.body,
  );
}

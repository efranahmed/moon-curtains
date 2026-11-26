"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Same image the children show (used as the lens background). */
  src: string;
  /** Lens magnification. */
  zoom?: number;
  /** Lens diameter in px. */
  size?: number;
  className?: string;
  children: React.ReactNode;
};

// Round "magnifying glass" that follows the mouse over an object-cover image.
// Only on devices with a real hover pointer (desktop); touch users tap → Lightbox instead.
export function HoverZoom({ src, zoom = 2.5, size = 180, className = "", children }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [natural, setNatural] = useState<{ w: number; h: number } | null>(null);
  const [canHover, setCanHover] = useState(false);
  const [lens, setLens] = useState<{ x: number; y: number; bg: string; pos: string } | null>(null);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    const img = new window.Image();
    img.onload = () => setNatural({ w: img.naturalWidth, h: img.naturalHeight });
    img.src = src;
  }, [src]);

  function onMove(e: React.MouseEvent) {
    const box = boxRef.current;
    if (!canHover || !natural || !box) return;
    const r = box.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;

    // Reproduce object-cover: rendered image size and its offset inside the box.
    const scale = Math.max(r.width / natural.w, r.height / natural.h);
    const rw = natural.w * scale;
    const rh = natural.h * scale;
    const ox = (r.width - rw) / 2;
    const oy = (r.height - rh) / 2;

    setLens({
      x,
      y,
      bg: `${rw * zoom}px ${rh * zoom}px`,
      pos: `${-((x - ox) * zoom - size / 2)}px ${-((y - oy) * zoom - size / 2)}px`,
    });
  }

  return (
    <div ref={boxRef} className={`relative ${className}`} onMouseMove={onMove} onMouseLeave={() => setLens(null)}>
      {children}
      {lens && (
        <span
          aria-hidden
          className="pointer-events-none absolute z-10 rounded-full border-4 border-white shadow-[0_8px_30px_rgba(0,0,0,0.35)] ring-1 ring-brand-accent"
          // Inline style: lens position/background are computed from the mouse position.
          style={{
            width: size,
            height: size,
            left: lens.x - size / 2,
            top: lens.y - size / 2,
            backgroundImage: `url(${src})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: lens.bg,
            backgroundPosition: lens.pos,
          }}
        />
      )}
    </div>
  );
}

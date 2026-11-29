"use client";

import { useEffect, useRef } from "react";

// Muted, looping hero video that reliably autoplays on mobile.
// - Forces the `muted` PROPERTY (not just the attribute) before playing: Android Chrome and
//   iOS Safari only allow autoplay when the element is truly muted.
// - Calls play() explicitly; if the browser blocks it, retries on the first touch/scroll/click.
// - Pauses while scrolled off screen (saves battery + data), resumes when visible.
// - Respects "reduce motion": stays paused on the poster frame.
export function HeroVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const tryPlay = () => video.play().catch(() => undefined);

    // Retry once on the first user interaction if autoplay was blocked.
    const events = ["touchstart", "pointerdown", "scroll", "keydown"] as const;
    const onFirstInteraction = () => {
      if (video.paused) tryPlay();
      events.forEach((e) => window.removeEventListener(e, onFirstInteraction));
    };
    events.forEach((e) => window.addEventListener(e, onFirstInteraction, { passive: true, once: true }));

    // Play when visible, pause when off screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) tryPlay();
        else video.pause();
      },
      { threshold: 0.2 },
    );
    observer.observe(video);

    tryPlay();

    return () => {
      observer.disconnect();
      events.forEach((e) => window.removeEventListener(e, onFirstInteraction));
    };
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
      aria-label={label}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

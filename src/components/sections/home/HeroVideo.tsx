"use client";

import { useEffect, useRef, useState } from "react";

// Muted, looping hero video that reliably autoplays on mobile.
// - Forces the `muted` PROPERTY (not just the attribute) before playing: Android Chrome and
//   iOS Safari only allow autoplay when the element is truly muted.
// - Calls play() explicitly; if the browser blocks it, retries on the first touch/scroll/click.
// - Fallback: if it still isn't playing after 1.5 s, a ▶ button appears (one tap always works).
// - Pauses while scrolled off screen (saves battery + data), resumes when visible.
// - Respects "reduce motion": stays paused on the poster frame.
// - Two formats: WebM/VP9 first (Chrome/Brave/Android decode it in software, so it works even
//   when a phone's hardware H.264 decoder fails), MP4/H.264 Main profile as fallback (iPhone).
type Props = { webm: string; mp4: string; poster: string; label: string };

export function HeroVideo({ webm, mp4, poster, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [blocked, setBlocked] = useState(false);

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
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const tryPlay = () =>
      video
        .play()
        .then(() => setBlocked(false))
        .catch(() => undefined);

    const onPlaying = () => setBlocked(false);
    video.addEventListener("playing", onPlaying);
    // If every source fails to load/decode, show the ▶ button instead of a frozen poster.
    const lastSource = video.querySelector("source:last-of-type");
    const onSourceError = () => setBlocked(true);
    lastSource?.addEventListener("error", onSourceError);

    // Retry on the first user interaction if autoplay was blocked.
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
    // Still not playing? Show the tap-to-play button.
    const fallback = window.setTimeout(() => {
      if (video.paused) setBlocked(true);
    }, 1500);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
      video.removeEventListener("playing", onPlaying);
      lastSource?.removeEventListener("error", onSourceError);
      events.forEach((e) => window.removeEventListener(e, onFirstInteraction));
    };
  }, []);

  return (
    <>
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
        <source src={webm} type='video/webm; codecs="vp9"' />
        <source src={mp4} type="video/mp4" />
      </video>

      {blocked && (
        <button
          type="button"
          onClick={() => ref.current?.play().then(() => setBlocked(false)).catch(() => undefined)}
          aria-label="Play video"
          className="absolute left-1/2 top-[24%] z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-brand-dark/50 text-white backdrop-blur-sm"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="ml-1 h-7 w-7">
            <path d="M8 5.5v13l11-6.5-11-6.5Z" />
          </svg>
        </button>
      )}
    </>
  );
}

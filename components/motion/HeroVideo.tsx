"use client";

import { useEffect, useRef, useState } from "react";
import { liftIntroAfter } from "@/lib/intro";

type Clip = { src: string; type: string };

/* 4K encodes of the owner's master (2026-12-22), unsharpened. The browser takes
   the first type it can decode: 10-bit HEVC, else H.264. The master itself is
   not shipped: at 113 MB it is over GitHub's 100 MB file limit. */
const DESKTOP_CLIPS: Clip[] = [
  { src: "/hero/landscape-desktop-hevc.mp4", type: 'video/mp4; codecs="hvc1.2.4.L153.90"' },
  { src: "/hero/landscape-desktop.mp4", type: "video/mp4" },
];
const PHONE_CLIPS: Clip[] = [{ src: "/hero/landscape-phone.mp4", type: "video/mp4" }];

/* Direction 3 "Mundial Film Title" (owner, 2026-12-21): full-colour
   match film behind the centered hero title. The LCP poster paints first (and
   stays static for JS-off and prefers-reduced-motion). Desktop loads the loop
   on idle; phones start the lighter 1080p encode on first interaction so
   Chrome never promotes a late video frame to LCP. Playback pauses offscreen. */
export function HeroVideo() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [clips, setClips] = useState<Clip[]>();
  const [playing, setPlaying] = useState(false);

  // Lift the Home loading screen once the hero has hydrated (never before INTRO_MIN_MS).
  useEffect(() => {
    const timer = globalThis.setTimeout(
      () => document.documentElement.setAttribute("data-ready", ""),
      liftIntroAfter(performance.now()),
    );
    return () => globalThis.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 767px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let idle = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const interactionEvents = ["pointerdown", "touchstart", "scroll", "keydown"] as const;

    const removeInteractionListeners = () => {
      for (const event of interactionEvents) window.removeEventListener(event, startPhone);
    };
    const startPhone = () => {
      if (reduced.matches || !phone.matches) return;
      removeInteractionListeners();
      setClips(PHONE_CLIPS);
    };
    const startDesktop = () => {
      if (reduced.matches || phone.matches) return;
      if ("requestIdleCallback" in window) {
        idle = window.requestIdleCallback(
          () => !reduced.matches && !phone.matches && setClips(DESKTOP_CLIPS),
          { timeout: 1200 },
        );
      } else {
        timer = globalThis.setTimeout(
          () => !reduced.matches && !phone.matches && setClips(DESKTOP_CLIPS),
          0,
        );
      }
    };
    const arm = () => {
      setClips(undefined);
      setPlaying(false);
      removeInteractionListeners();
      if (reduced.matches) return;
      if (phone.matches) {
        for (const event of interactionEvents) {
          window.addEventListener(event, startPhone, { passive: true, once: true });
        }
      } else if (document.readyState === "complete") {
        startDesktop();
      } else {
        window.addEventListener("load", startDesktop, { once: true });
      }
    };

    arm();
    phone.addEventListener("change", arm);
    reduced.addEventListener("change", arm);

    return () => {
      window.removeEventListener("load", startDesktop);
      removeInteractionListeners();
      phone.removeEventListener("change", arm);
      reduced.removeEventListener("change", arm);
      if (idle) window.cancelIdleCallback(idle);
      if (timer) globalThis.clearTimeout(timer);
    };
  }, []);

  // Play when hero is in view and tab is visible; pause offscreen or in background
  // tabs to save GPU/battery, and resume cleanly on return.
  useEffect(() => {
    if (!clips) return;
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap) return;

    let inView = true;
    const syncPlayback = () => {
      if (inView && !document.hidden) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting);
        syncPlayback();
      },
      { threshold: 0.05 },
    );
    io.observe(wrap);
    document.addEventListener("visibilitychange", syncPlayback);
    syncPlayback();
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [clips]);

  return (
    <div ref={wrapRef} aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden bg-night">
      {/* Crisp LCP poster: always present under JS-off, reduced motion, and before video fades in. */}
      <picture>
        <source media="(max-width: 767px)" srcSet="/hero/film-poster-phone.webp" />
        <img
          src="/hero/film-poster.webp"
          alt=""
          width={1600}
          height={900}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 size-full object-cover object-[50%_28%] contrast-[1.08] brightness-[0.84] saturate-[1.08]"
        />
      </picture>
      {clips ? (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          width={1600}
          height={900}
          onCanPlay={() => setPlaying(true)}
          className={`absolute inset-0 size-full object-cover object-[50%_28%] contrast-[1.08] brightness-[0.84] saturate-[1.08] transition-opacity duration-700 ease-out motion-reduce:transition-none ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        >
          {clips.map((clip) => (
            <source key={clip.src} src={clip.src} type={clip.type} />
          ))}
        </video>
      ) : null}
    </div>
  );
}

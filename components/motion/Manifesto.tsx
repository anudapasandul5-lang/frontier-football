"use client";

import { useEffect, useRef, useState } from "react";

/* Home manifesto (option K): one line from the site, set huge. Words light up as the
   block scrolls through the screen; with reduced motion (or before the script
   runs) every word is already lit. */
export function Manifesto({ id, text, accents }: { id: string; text: string; accents: Record<string, string> }) {
  const words = text.split(" ");
  const box = useRef<HTMLHeadingElement>(null);
  const [lit, setLit] = useState(words.length);
  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = box.current!.getBoundingClientRect();
      const p = (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35);
      setLit(Math.round(Math.min(1, Math.max(0, p)) * words.length));
    };
    const onScroll = () => void (frame ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [words.length]);
  return (
    // The line is the section's heading, so heading navigation reaches it.
    <h2 id={id} ref={box} className="font-display text-display-l leading-[0.95] font-bold text-pretty uppercase">
      {words.map((w, i) => {
        const key = w.replace(/\W/g, "").toLowerCase();
        return (
          <span key={i} className={`transition-colors duration-300 ${i < lit ? (accents[key] ?? "text-bone") : "text-bone/15"}`}>
            {w}{" "}
          </span>
        );
      })}
    </h2>
  );
}

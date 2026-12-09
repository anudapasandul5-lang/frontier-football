"use client";

import { useEffect, useState } from "react";
import { HeroSphere } from "@/components/motion/HeroSphere";
import type { HeroSphereVariant } from "@/lib/arena/hero-sphere";

const OPTIONS: { id: Exclude<HeroSphereVariant, "default">; code: string; label: string; note: string }[] = [
  {
    id: "a",
    code: "A",
    label: "Horizon Dome",
    note: "Centered copy above a huge bottom-cropped dome",
  },
  {
    id: "b",
    code: "B",
    label: "Editorial Split",
    note: "Left stack + giant globe bleeding right & bottom",
  },
  {
    id: "c",
    code: "C",
    label: "Cinema Close-Up",
    note: "Ultra-zoomed ball, rim blur & lower-third bar",
  },
];

export function HeroLabClient() {
  const [variant, setVariant] = useState<Exclude<HeroSphereVariant, "default">>("a");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("v")?.toLowerCase();
    if (q === "a" || q === "b" || q === "c") {
      setVariant(q);
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "1" || e.key.toLowerCase() === "a") setVariant("a");
      if (e.key === "2" || e.key.toLowerCase() === "b") setVariant("b");
      if (e.key === "3" || e.key.toLowerCase() === "c") setVariant("c");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const select = (next: Exclude<HeroSphereVariant, "default">) => {
    setVariant(next);
    const url = new URL(window.location.href);
    url.searchParams.set("v", next);
    window.history.replaceState(null, "", url.toString());
  };

  const active = OPTIONS.find((o) => o.id === variant) ?? OPTIONS[0];

  return (
    <>
      {/* Compact floating lab switcher tucked neatly under the top-right nav bar */}
      <aside
        aria-label="Hero layout variations"
        className="fixed top-[5.35rem] right-[clamp(0.75rem,1.8vw,1.75rem)] z-[55] flex flex-col items-end gap-1.5"
      >
        <div className="flex items-center gap-1 rounded-full bg-night/85 p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12),0_16px_40px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl">
          {OPTIONS.map((opt) => {
            const isActive = opt.id === variant;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => select(opt.id)}
                aria-pressed={isActive}
                className={`press cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-[0.04em] transition-colors duration-150 ${
                  isActive
                    ? "bg-yellow text-ink"
                    : "text-bone/75 hover:bg-bone/10 hover:text-bone"
                }`}
              >
                <span className="font-bold">{opt.code}</span>
                <span className="hidden sm:inline"> · {opt.label}</span>
              </button>
            );
          })}
        </div>
        <p className="hidden rounded-full bg-black/70 px-3 py-1 text-[0.7rem] text-bone/65 backdrop-blur-md md:block">
          {active.note} <span className="text-bone/40">(keys 1–3)</span>
        </p>
      </aside>

      <HeroSphere variant={variant} />
    </>
  );
}

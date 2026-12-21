"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { pages } from "@/lib/routes";

const partner = "/collaborate#talk";

/* The header's links (Thariq feedback round, 2026-12-01: "make this a bar",
   replacing the full-screen word menu). Desktop: the seven pages as text
   links (Partner button removed, owner 2026-12-02). Phone: a Menu button that opens a plain list
   under the bar. It is a disclosure, not a modal: aria-expanded on the button,
   Escape closes it and puts focus back on the button. */
export function Menu({ instagram }: { instagram: { url: string; handle: string } | null }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const path = usePathname();

  // Mobile native (2026-12-04): a tap anywhere outside the bar closes the menu, as a native
  // sheet does. pointerdown, not click, so it answers the moment the finger lands.
  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  function closeOnEscape(event: React.KeyboardEvent) {
    if (event.key !== "Escape" || !open) return;
    setOpen(false);
    button.current?.focus();
  }

  const current = (href: string) => (path === href ? "page" : undefined);

  return (
    <div ref={root} className="flex items-center gap-[clamp(1rem,2vw,2rem)]" onKeyDown={closeOnEscape}>
      <nav aria-label="Main" className="max-lg:hidden">
        <ul className="flex items-center gap-[clamp(0.85rem,1.4vw,1.4rem)]">
          {pages.map((p) => (
            <li key={p.href}>
              <a
                href={p.href}
                aria-current={current(p.href)}
                className="flex min-h-11 items-center font-display text-[0.84rem] font-normal whitespace-nowrap transition-colors duration-150 [font-synthesis:none] hover:text-yellow aria-[current=page]:text-yellow"
              >
                {p.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(!open)}
        className="btn inline-flex min-h-11 cursor-pointer items-center border-2 border-yellow px-4 font-display text-[0.8rem] font-normal text-yellow uppercase [font-synthesis:none] lg:hidden"
      >
        {open ? "Close" : "Menu"}
      </button>
      {/* Mobile native (2026-12-04): always rendered so it can animate. Closed, it is
          invisible and inert (visibility: hidden also takes it out of the accessibility tree).
          Opens from the Menu button's corner in 200ms ease-out, closes in 150ms; reduced
          motion fades only. Its own scroll is contained, and the page behind is locked
          (:root:has(#site-menu[data-open="true"]) in globals.css). */}
      <nav
        id="site-menu"
        aria-label="Pages"
        data-open={open}
        inert={!open}
        className="invisible absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem-env(safe-area-inset-top,0px))] origin-top-right translate-y-[-6px] scale-[0.97] overflow-y-auto overscroll-contain rounded-3xl bg-night/80 opacity-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_10px_34px_-14px_rgba(0,0,0,0.6)] backdrop-blur-xl backdrop-saturate-150 transition-[opacity,scale,translate,visibility] duration-150 ease-[var(--ease-out)] data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:scale-100 data-[open=true]:opacity-100 data-[open=true]:duration-200 motion-reduce:translate-y-0 motion-reduce:scale-100 lg:hidden"
      >
        <ul className="flex flex-col px-4 py-2">
          {pages.map((p) => (
            <li key={p.href} className="border-b border-bone/10">
              <a
                href={p.href}
                aria-current={current(p.href)}
                onClick={() => setOpen(false)}
                // Same face as the desktop bar's links (owner, 2026-12-04: the plain Inter list looked off-brand).
                className="-mx-3 flex min-h-12 items-center rounded-xl px-3 font-display text-[1.05rem] font-bold uppercase transition-colors duration-100 active:bg-bone/10 aria-[current=page]:text-yellow"
              >
                {p.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 px-4 pt-2 pb-6">
          <a href={partner} onClick={() => setOpen(false)} className="btn inline-flex min-h-12 items-center bg-yellow px-6 font-display text-button font-bold text-ink uppercase">
            Partner with us
          </a>
          {instagram ? (
            <a href={instagram.url} className="micro flex min-h-11 items-center underline-offset-4 hover:underline">
              Instagram {instagram.handle}
            </a>
          ) : null}
        </div>
      </nav>
    </div>
  );
}

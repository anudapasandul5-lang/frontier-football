"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { pages } from "@/lib/routes";

const partner = "/collaborate#talk";

/* The header's links (Thariq feedback round, 2026-12-01: "make this a bar",
   replacing the full-screen word menu). Desktop: the seven pages as text
   links and the Partner button. Phone: a Menu button that opens a plain list
   under the bar. It is a disclosure, not a modal: aria-expanded on the button,
   Escape closes it and puts focus back on the button. */
export function Menu({ instagram }: { instagram: { url: string; handle: string } | null }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const path = usePathname();

  // The bar is transparent at the top of the page and night once scrolled (globals.css .site-header).
  useEffect(() => {
    const header = button.current?.closest("header");
    if (!header) return;
    const update = () => header.toggleAttribute("data-scrolled", window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  function closeOnEscape(event: React.KeyboardEvent) {
    if (event.key !== "Escape" || !open) return;
    setOpen(false);
    button.current?.focus();
  }

  const current = (href: string) => (path === href ? "page" : undefined);

  return (
    <div className="flex items-center gap-[clamp(1rem,2vw,2rem)]" onKeyDown={closeOnEscape}>
      <nav aria-label="Main" className="max-lg:hidden">
        <ul className="flex items-center gap-[clamp(0.9rem,1.6vw,1.75rem)]">
          {pages.map((p) => (
            <li key={p.href}>
              <a
                href={p.href}
                aria-current={current(p.href)}
                className="flex min-h-11 items-center text-[0.95rem] font-medium whitespace-nowrap transition-colors duration-150 hover:text-yellow aria-[current=page]:text-yellow"
              >
                {p.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a href={partner} className="btn inline-flex min-h-11 items-center bg-yellow px-5 font-display text-button font-bold text-ink uppercase max-lg:hidden">
        Partner
      </a>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(!open)}
        className="btn inline-flex min-h-11 cursor-pointer items-center border-2 border-yellow px-4 font-display text-button font-bold text-yellow uppercase lg:hidden"
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-menu" aria-label="Pages" hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto bg-night lg:hidden">
        <ul className="flex flex-col px-4 py-2">
          {pages.map((p) => (
            <li key={p.href} className="border-b border-bone/10">
              <a
                href={p.href}
                aria-current={current(p.href)}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center text-lg font-medium aria-[current=page]:text-yellow"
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

import raw from "@/content.js";
import { outboundLinks, parseContent } from "@/lib/content-data";
import { Menu } from "@/components/primitives/Menu";

/* Thariq feedback round (2026-12-01): a solid black bar on every page, fixed
   and always visible, replacing the floating crest and the full-screen word
   menu. Left: the brand kit's own lockup, the name inside the ball (Anuda's
   pick, logo C). It is 80px tall so every hero's existing h-20 spacer and the
   scroll-mt-24 anchor offsets still clear it. Mounted once per page: Home and
   PageShell.

   Instagram is looked up from content.js rather than typed here, so blanking
   its url there removes the link instead of shipping a dead one. */
export function Nav({ crestPriority = false }: { crestPriority?: boolean }) {
  const instagram = outboundLinks(parseContent(raw)).find((link) => link.name === "Instagram");
  return (
    // Side and top padding live in .site-header (globals.css) so they can include the safe-area insets.
    <header className="site-header pointer-events-none text-bone">
      {/* Floating glass pill like FLOST8's nav, keeping Frontier's sizes and layout (owner, 2026-12-02); it spans the screen with a small gap at each side, no width cap (owner, 2026-12-02).
          pt-2 + h-[4.5rem] = 80px, so every hero's h-20 spacer and scroll-mt-24 still clear it. */}
      <div className="site-header__bar pointer-events-auto relative mx-auto flex h-16 w-full items-center justify-between gap-6 rounded-full bg-night/60 pr-3 pl-3.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_10px_34px_-14px_rgba(0,0,0,0.6)] backdrop-blur-xl backdrop-saturate-150 transition-[background-color,color,box-shadow] duration-500 lg:w-fit lg:max-w-full lg:gap-9 lg:pr-7 lg:pl-3.5">
        <a href="/" className="relative block shrink-0" aria-label="Frontier Football, home">
          <img
            src="/brand/lockup-yellow-sm.webp"
            alt=""
            width={256}
            height={249}
            className="site-header__logo--dark h-12 w-auto transition-opacity duration-300"
            fetchPriority={crestPriority ? "high" : undefined}
          />
          <img
            src="/brand/lockup-black.webp"
            alt=""
            width={256}
            height={249}
            aria-hidden="true"
            className="site-header__logo--light pointer-events-none absolute inset-0 h-12 w-auto opacity-0 transition-opacity duration-300"
          />
        </a>
        <Menu instagram={instagram?.url ? { url: instagram.url, handle: instagram.handle ?? "" } : null} />
      </div>
    </header>
  );
}

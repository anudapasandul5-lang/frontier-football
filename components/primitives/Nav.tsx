import raw from "@/content.js";
import { outboundLinks, parseContent } from "@/lib/content-data";
import { Menu } from "@/components/primitives/Menu";

/* Thariq feedback round (2026-12-01): a bar on every page (transparent over the hero, night once scrolled), fixed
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
    <header className="site-header text-bone">
      {/* Same side gutter as the page headlines (PageHero, WhoWeAre, Partners), so the logo lines up with them. */}
      <div className="flex h-20 w-full items-center justify-between gap-6 px-[clamp(1rem,2.5vw,3rem)]">
        <a href="/" className="block shrink-0" aria-label="Frontier Football, home">
          <img
            src="/brand/lockup-yellow-sm.webp"
            alt=""
            width={256}
            height={249}
            className="h-16 w-auto"
            fetchPriority={crestPriority ? "high" : undefined}
          />
        </a>
        <Menu instagram={instagram?.url ? { url: instagram.url, handle: instagram.handle ?? "" } : null} />
      </div>
    </header>
  );
}

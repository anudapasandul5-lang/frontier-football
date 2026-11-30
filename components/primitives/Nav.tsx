import raw from "@/content.js";
import { outboundLinks, parseContent } from "@/lib/content-data";
import { Menu } from "@/components/primitives/Menu";

export const pages = [
  { href: "/who-we-are", label: "Who We Are" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/community", label: "Community" },
  { href: "/collaborate", label: "Collaborate" },
  { href: "/contact", label: "Contact" },
];

/* Three-part nav (DESIGN.md): page links left, crest centre, the one action
   right. It sits at the top of the page's first canvas and takes that canvas's
   colour, so it never needs a bar of its own. Not fixed: a fixed nav would
   pass over bone, ink and four colour fields, and no single text colour reads
   on all six. The mobile menu is a native <details>, so it opens with JS off.

   Instagram is looked up from content.js rather than typed here, so blanking
   its url there removes the link instead of shipping a dead one. */
/* `floating` (home, opus55): the header is fixed and takes the text colour of
   the canvas under it (Interactions.tsx sets data-ui-tone). The calling hero
   provides its own spacer so its canvas also covers the header area. */
export function Nav({ crestPriority = false, floating = false }: { crestPriority?: boolean; floating?: boolean }) {
  const instagram = outboundLinks(parseContent(raw)).find((link) => link.name === "Instagram");
  return (
    <>
    <header
      data-floating={floating || undefined}
      className={floating ? "site-header" : "relative z-10 mx-auto flex h-20 w-full max-w-[1450px] items-center justify-between px-4 md:px-8"}
    >
      <div className={floating ? "mx-auto flex h-20 w-full max-w-[1450px] items-center justify-between px-4 md:px-8" : "contents"}>
      {/* Jet Black plate: the yellow symbol must not sit on bone or yellow sections (brand kit: no low-contrast placement). */}
      <a href="/" className="block rounded-full bg-ink p-1.5 transition-[scale] duration-200 ease-[var(--ease-out)] hover:scale-105 active:scale-[0.97]" aria-label="Frontier Football, home">
        <img
          src="/brand/symbol-yellow.webp"
          alt=""
          width={370}
          height={360}
          className="h-12 w-auto"
          fetchPriority={crestPriority ? "high" : undefined}
        />
      </a>
      <Menu instagram={instagram?.url ? { url: instagram.url, handle: instagram.handle ?? "" } : null} />
      </div>
    </header>
    </>
  );
}

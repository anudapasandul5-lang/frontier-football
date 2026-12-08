import raw from "@/content.js";
import { brandIcons } from "@/lib/brand-icons";
import { outboundLinks, parseContent } from "@/lib/content-data";

/* Footer (plan, 2026-10-28): just the platform icons, FLOST8 style, no text
   links (the menu already lists every page). Socials come from content.js, so
   blanking a url there drops the icon instead of shipping a dead link.
   WhatsApp stays with the actions that carry its prefilled text. The icons sit
   in the centre of the bar, the copyright at the right (owner, 2026-10-28).
   Black with the yellow lockup since 2026-11-30 (Anuda: "make this black"). */
const data = parseContent(raw);
const socials = outboundLinks(data).filter((link) => link.name === "Instagram" || link.name === "TikTok");
// The email on every page (2026-11-27 polish), so contact is never more than one tap away.
const email = data.contact.email;

export function Footer() {
  return (
    <footer className="bg-night text-bone pt-[clamp(2rem,6vh,4rem)] pb-[max(2.5rem,calc(env(safe-area-inset-bottom,0px)+1rem))]">
      <div className="frame">
        <div className="grid items-center gap-6 border-t border-current/25 pt-8 text-sm text-current sm:grid-cols-[1fr_auto_1fr]">
          <a href="/" aria-label="Frontier Football, home" className="justify-self-center sm:justify-self-start">
            <img src="/brand/lockup-yellow.webp" alt="" width={1200} height={1167} loading="lazy" decoding="async" className="h-20 w-auto" />
          </a>
          <ul aria-label="Social" className="flex justify-center gap-3">
            {socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} (opens in a new tab)`}
                  className="press flex size-11 items-center justify-center rounded-full border-2 border-current transition-[color,background-color,border-color,scale] hover:border-blue hover:bg-blue hover:text-bone"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
                    <path d={brandIcons[social.name!]} />
                  </svg>
                </a>
              </li>
            ))}
        </ul>
          <div className="grid justify-items-center gap-1 sm:justify-self-end sm:justify-items-end">
            {email ? (
              <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center normal-case underline-offset-4 hover:underline">
                {email}
              </a>
            ) : null}
            <p>&copy; {new Date().getFullYear()} Frontier Football</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

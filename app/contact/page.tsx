import type { Metadata } from "next";
import raw from "@/content.js";
import { brandIcons } from "@/lib/brand-icons";
import { outboundLinks, parseContent, whatsappHref } from "@/lib/content-data";
import { PageHero, heroButton } from "@/components/pages/PageHero";
import { PageShell } from "@/components/pages/PageShell";
import { PastActivities } from "@/components/pages/PastActivities";
import { SplitReveal } from "@/components/primitives/SplitReveal";

export const metadata: Metadata = { title: "Contact" };

/* opus55: a photo hero with the two ways in as buttons, then the details set
   as big type on a yellow panel (each line is a link), the channel logos from
   the home closing band, the photo strip and the record. */
export default function Contact() {
  const data = parseContent(raw);
  const { email, whatsapp, playerMessage } = data.contact;
  const playerLink = whatsappHref(whatsapp, playerMessage);
  const socials = outboundLinks(data).filter((link) => link.name === "Instagram" || link.name === "TikTok");
  // Lowercase: an address set in caps reads as shouting and breaks badly.
  // It wraps only at its dots and @ (the <wbr>s below), never mid-word.
  // min-h-11: a 44px tap target on phones, where one line is only 24px tall.
  const big = "block min-h-11 font-display text-display-m leading-[0.95] font-bold underline-offset-[0.12em] hover:underline";

  return (
    <PageShell
      hero={
        <PageHero
          chapter="Contact"
          brand
          lines={["Get in", "touch."]}
          photo={{ src: "/brand/lockup-yellow.webp", alt: "Frontier Football" }}
          paragraphClassName="lg:-translate-y-[2px]"
          actions={
            <>
              {email ? (
                <a href={`mailto:${email}`} className={`${heroButton} bg-yellow text-ink hover:bg-yellow/90`}>
                  Email us
                </a>
              ) : null}
              {playerLink ? (
                <a
                  href={playerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp us (opens in a new tab)"
                  className={`${heroButton} border-2 border-yellow text-yellow hover:bg-yellow hover:text-ink`}
                >
                  WhatsApp us
                </a>
              ) : null}
            </>
          }
        >
          Email or WhatsApp us below. Want to play?{" "}
          <a href="/community#sunday-league" className="underline underline-offset-4">
            Sunday Socials are planned
          </a>
          ; message us to hear when they open. Brands, head to{" "}
          <a href="/collaborate" className="underline underline-offset-4">Collaborate</a>.
        </PageHero>
      }
    >
      <section data-tone="ink" data-chapter="Details" aria-labelledby="details-heading" className="bg-yellow text-ink">
        <div className="frame grid gap-[clamp(2rem,6vh,4rem)] pt-[clamp(2.5rem,7vh,4.5rem)] pb-[clamp(1.75rem,4vh,2.75rem)]">
          <SplitReveal
            id="details-heading"
            lines={["Say hello."]}
            className="font-display text-display-l leading-[0.85] font-bold uppercase"
          />
          <dl className="grid gap-10 border-t-2 border-ink pt-8">
            {email ? (
              <div>
                <dt className="micro mb-3">Email</dt>
                <dd>
                  <a className={big} href={`mailto:${email}`}>
                    {email.split(/(?=[.@])/).map((part, i) => (
                      <span key={i}>
                        {i > 0 ? <wbr /> : null}
                        {part}
                      </span>
                    ))}
                  </a>
                </dd>
              </div>
            ) : null}
            {playerLink ? (
              <div>
                <dt className="micro mb-3">WhatsApp</dt>
                <dd>
                  <a
                    className={big}
                    href={playerLink}
                    target="_blank"
                    rel="noopener noreferrer"
                   
                    aria-label={`Message ${whatsapp} on WhatsApp (opens in a new tab)`}
                  >
                    {whatsapp}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
          {socials.length > 0 ? (
            <div>
              <p className="micro mb-3">Follow</p>
              <ul className="flex flex-wrap items-center gap-3">
                {socials.map((link) => {
                  const icon = link.name ? brandIcons[link.name] : undefined;
                  return (
                    <li key={link.name}>
                      <a
                        href={link.url!}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Frontier Football on ${link.name} (opens in a new tab)`}
                        className="press group flex h-14 items-center gap-3 rounded-full border-2 border-ink px-5 transition-[color,background-color,border-color,scale] hover:border-blue hover:bg-blue hover:text-bone"
                      >
                        {icon ? (
                          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-current">
                            <path d={icon} />
                          </svg>
                        ) : null}
                        {/* .micro sets its own muted colour, so it turns bone with the blue hover too (2026-12-04). */}
                        <span className="micro group-hover:text-bone">{link.handle ?? link.name}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <PastActivities />
    </PageShell>
  );
}

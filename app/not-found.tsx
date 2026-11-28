import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { phoneSrcSet } from "@/lib/phone-image";

export const metadata: Metadata = { title: "Offside", robots: { index: false } };

const button = "flex min-h-12 items-center rounded-full px-6 font-display text-button font-bold uppercase transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]";

/* The branded 404 (plan L6b): night mode, a real photo, a way home and a way
   to the gallery. The static export writes it as 404.html, which the host
   serves with a 404 status for any unknown URL. */
export default function NotFound() {
  return (
    <PageShell night>
      <section className="grid md:min-h-svh md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
        {/* The text column lines up with the nav and footer frame (1170px, centred) rather than the column edge. */}
        <div className="frame flex flex-col justify-end py-12 md:justify-center md:py-20 min-[1170px]:pl-[calc((100vw-1170px)/2+32px)]">
          <p className="micro">404 / Page not found</p>
          <h1 className="mt-5 font-display text-[calc(clamp(4rem,18vw,12rem)*0.6)] leading-[0.84] font-bold uppercase">
            Offside<span className="text-yellow">.</span>
          </h1>
          <p className="mt-6 max-w-[34ch] text-lead leading-snug">
            That page was never in play. It may have moved, or the link is off.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/" className={`${button} bg-yellow text-ink`}>
              Back to home
            </a>
            <a href="/gallery" className={`${button} border border-bone`}>
              See the gallery
            </a>
          </div>
        </div>
        {/* Whole photo, never cropped, with room above the footer (jury 2026-11-27). */}
        <figure className="flex items-center px-[clamp(1rem,2.5vw,3rem)] pb-[clamp(2rem,5vh,3rem)] md:py-20">
          <img
            src="/pages/notfound.webp"
            srcSet={phoneSrcSet("/pages/notfound.webp")}
            sizes="100vw"
            alt="Players chase the ball beside the palm trees at 4 x 4 Series SZN 6"
            width={1200}
            height={1000}
            // Lazy: React otherwise preloads this image into every page's head.
            loading="lazy"
            className="block h-auto w-full"
          />
        </figure>
      </section>
    </PageShell>
  );
}

import { Fragment } from "react";
import { marqueePhotos, statementPhoto } from "@/lib/home-photos";
import { MomentMotion } from "@/components/motion/MomentMotion";
import { phoneSrcSet } from "@/lib/phone-image";

/* Act 3, the echo act (owner picked the echo style, 2026-11-27, lab 20-23).
   The server markup is a complete, still poster: the whole photo, label and
   both lines. MomentMotion only moves what is already there, after hydration
   and only when motion is allowed (HOUSE-RULES section 5). The outlined echo
   copies are decoration: hidden from screen readers and invisible until the
   motion shows them.

   Copy: "Talent was never missing. The platform was." is the owner's own line
   (v1 hero, from the 4x4 Series proposal deck). "Built by football. Powered
   by community." is v1's brand tagline. Nothing else is said.

   Photo dimming: bg-ink/35, measured 2026-11-27. Over the middle band where
   the words sit, the brightest photo (moment-kick) keeps the yellow line at
   3.3:1 or better for three quarters of its pixels (large text needs 3:1);
   the others are higher. Under reduced motion the dimming is dropped, the
   words go above the photos, and all five photos wrap whole in full colour. */

// Four outlined copies each side of a line. The motion sets their distance
// from the measured line height, so a line that wraps on a phone still stacks.
const SIDES = [-4, -3, -2, -1, 1, 2, 3, 4];

function Echoes({ text }: { text: string }) {
  return SIDES.map((k) => (
    <span
      key={k}
      aria-hidden="true"
      data-k={k}
      className="moment-echo invisible absolute inset-x-0 top-0 block text-transparent"
      style={{ WebkitTextStroke: "1px var(--color-bone)" }}
    >
      {text}
    </span>
  ));
}

export function Moment() {
  const strip = [marqueePhotos[0], statementPhoto, ...marqueePhotos.slice(1)];
  return (
    <section id="moment" data-tone="bone" aria-labelledby="moment-heading" className="canvas-night relative overflow-x-clip">
      <div className="moment-stage relative h-svh overflow-hidden bg-night motion-reduce:flex motion-reduce:h-auto motion-reduce:flex-col motion-reduce:overflow-visible">
        {/* A strip of whole photos, never cropped (owner, 2026-11-27). Each is
            full height at its own ratio, so neighbours fill the sides instead
            of black bars (owner: no side borders). On phones each is screen
            wide. The main photo is second so one photo always covers its left. */}
        <div className="moment-photo absolute inset-0 motion-reduce:static">
          <div className="moment-strip absolute inset-y-0 left-0 flex items-center gap-1 motion-reduce:static motion-reduce:flex-wrap motion-reduce:justify-center">
            {strip.map((p) => (
              <img
                key={p.id}
                src={p.src}
                srcSet={phoneSrcSet(p.src)}
                sizes="(max-width: 899px) 100vw, 150vh"
                alt={p.alt}
                width={p.w}
                height={p.h}
                loading="lazy"
                decoding="async"
                data-main={p.id === statementPhoto.id ? "" : undefined}
                className="block h-full w-auto max-w-none shrink-0 object-contain max-[899px]:h-auto max-[899px]:w-screen motion-reduce:h-auto! motion-reduce:w-full! md:motion-reduce:w-[calc(50%-2px)]!"
              />
            ))}
          </div>
          {/* A soft dark pool behind the centred words keeps them readable over bright, busy daytime photos (jury 2026-11-27). */}
          <span aria-hidden="true" className="absolute inset-0 bg-ink/35 bg-[radial-gradient(ellipse_55%_40%_at_50%_50%,rgb(10_10_10/0.55),transparent)] motion-reduce:hidden" />
        </div>
        <div className="pointer-events-none absolute inset-0 z-20 grid place-content-center px-4 text-center motion-reduce:static motion-reduce:order-first motion-reduce:py-[clamp(2.5rem,7vh,4.5rem)]">
          <p className="moment-label mb-5 font-display text-[calc(clamp(1.1rem,2.4vw,2.25rem)*0.77)] leading-[1] font-bold tracking-[0.04em] text-yellow uppercase [text-shadow:0_1px_12px_rgb(0_0_0/0.7)]">
            Built by football. Powered by community.
          </p>
          <h2 id="moment-heading" className="font-serif text-[calc(clamp(2.6rem,7vw,6.5rem)*0.7)] leading-[0.92] text-bone uppercase text-balance">
            <span className="moment-line relative block">
              <Echoes text="Talent was never missing." />
              <span className="relative">Talent was never missing.</span>
            </span>
            {/* The answer line rises word by word out of a clean edge, solid
                yellow, no outlines over the photos (owner, 2026-11-27). The
                padding gives the caps room inside each word's mask. */}
            <span className="moment-line--last block text-yellow">
              {["The", "platform", "was."].map((w, i) => (
                <Fragment key={w}>
                  {i > 0 ? " " : null}
                  <span className="-my-[0.08em] inline-block overflow-hidden py-[0.08em] align-bottom">
                    <span className="moment-rise inline-block">{w}</span>
                  </span>
                </Fragment>
              ))}
            </span>
          </h2>
        </div>
      </div>
      <MomentMotion />
    </section>
  );
}

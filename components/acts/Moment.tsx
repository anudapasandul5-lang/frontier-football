import { marqueePhotos } from "@/lib/home-photos";
import { phoneSrcSet } from "@/lib/phone-image";

/* Act 3, the echo act (owner picked the echo style, 2026-11-27, lab 20-23).
   Still since 2026-11-28 (owner: only the hero and Milestones animate on
   Home): the words beside one whole photo (photo 7, ashan-kick) in full colour. The scroll motion lives on in MomentMotion and the lab.

   Copy: "Talent was never missing. The platform was." is the owner's own line
   (v1 hero, from the 4x4 Series proposal deck). "Built by football. Powered
   by community." is v1's brand tagline. Nothing else is said.

   Photo dimming: bg-ink/35, measured 2026-11-27. Over the middle band where
   the words sit, the brightest photo (moment-kick) keeps the yellow line at
   3.3:1 or better for three quarters of its pixels (large text needs 3:1);
   the others are higher. The still layout has no words over the photo, so no dimming. */

export function Moment() {
  const photo = marqueePhotos.find((p) => p.id === "ashan-kick")!;
  return (
    <section id="moment" data-tone="bone" aria-labelledby="moment-heading" className="canvas-night relative overflow-x-clip">
      {/* Words left, one whole photo right; stacked on phones (owner, 2026-11-28). */}
      {/* Wider than .frame so the photo gets the weight (owner, 2026-11-28: "elevate it"). */}
      <div className="moment-stage mx-auto grid max-w-[1440px] items-center gap-8 bg-night px-4 py-[clamp(3.5rem,12vh,7rem)] md:grid-cols-[5fr_7fr] md:gap-[clamp(2rem,5vw,5rem)] md:px-8">
        <div>
          <span aria-hidden="true" className="mb-6 block h-1 w-16 bg-yellow" />
          <p className="moment-label mb-6 font-display text-[calc(clamp(1.1rem,2.4vw,2.25rem)*0.77)] leading-[1] font-bold tracking-[0.04em] text-yellow uppercase">
            Built by football. Powered by community.
          </p>
          <h2 id="moment-heading" className="font-serif text-[clamp(2.5rem,5.6vw,5.75rem)] leading-[0.9] text-bone uppercase text-balance">
            <span className="block">Talent was never missing.</span>
            <span className="block text-yellow">The platform was.</span>
          </h2>
        </div>
        <img
          src={photo.src}
          srcSet={phoneSrcSet(photo.src)}
          sizes="(max-width: 767px) 100vw, 60vw"
          alt={photo.alt}
          width={photo.w}
          height={photo.h}
          loading="lazy"
          decoding="async"
          className="block h-auto max-h-[80svh] w-full object-contain"
        />
      </div>
    </section>
  );
}

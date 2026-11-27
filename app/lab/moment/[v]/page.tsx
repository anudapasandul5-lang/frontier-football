import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MomentVariant } from "@/components/lab/MomentVariant";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { variants } from "@/lib/moment-variants";

export const metadata: Metadata = { title: "Talent section variation", robots: { index: false } };

export function generateStaticParams() {
  return variants.map((v) => ({ v: String(v.n) }));
}

// One variation per page, with a screen above and below so the pin has room.
export default async function MomentVariantPage({ params }: { params: Promise<{ v: string }> }) {
  const { v } = await params;
  const variant = variants.find((x) => String(x.n) === v);
  if (!variant) notFound();
  const prev = variant.n === 1 ? variants.length : variant.n - 1;
  const next = variant.n === variants.length ? 1 : variant.n + 1;
  return (
    <>
      <SmoothScroll />
      <main className="canvas-night">
        <header className="frame flex min-h-svh flex-col justify-center gap-4">
          <p className="micro uppercase tracking-[0.16em]">
            <a href="/lab/moment" className="underline">All {variants.length}</a> · Variation {String(variant.n).padStart(2, "0")} of {variants.length}
          </p>
          <h1 className="font-display text-display-m leading-[0.9] font-bold uppercase">
            {variant.name}
          </h1>
          <p className="max-w-[48ch] text-lead text-muted">{variant.idea}</p>
          <p className="micro uppercase tracking-[0.16em] text-yellow">Scroll down ↓</p>
        </header>
        <MomentVariant v={variant.n} />
        <nav className="frame flex min-h-[60svh] items-center justify-between font-display text-title font-bold uppercase">
          <a href={`/lab/moment/${prev}`} className="hover:text-yellow">← {String(prev).padStart(2, "0")}</a>
          <a href={`/lab/moment/${next}`} className="hover:text-yellow">{String(next).padStart(2, "0")} →</a>
        </nav>
      </main>
    </>
  );
}

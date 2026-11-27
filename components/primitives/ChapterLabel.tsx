/* Home chapter label ("01 · Who we are"), styled like the hero's "00 · Home" so
   every section reads as one run (cohesion pass, 2026-11-27). aria-hidden: the
   section heading already names it, so screen readers would hear it twice. */
export function ChapterLabel({ n, children }: { n: string; children: string }) {
  return (
    <p aria-hidden="true" className="micro uppercase tracking-[0.16em]">
      {n} · {children}
    </p>
  );
}

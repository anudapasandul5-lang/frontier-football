"use client";

import { useEffect, useRef } from "react";

/* Justified rows end flush (owner, 2026-11-28: "fill this out"). The row
   count changes with the width, so a fixed photo count can't fill the last
   row everywhere. After layout: a last row at least 60% full stretches to
   the edge (data-flush drops the ::after filler); a shorter one is hidden.
   Renders an empty marker; it works on its previous sibling. */
export const MIN_FILL = 0.6;

/** Index of the first photo in the last row, and whether to keep (stretch) it. */
export function lastRow(tops: number[], widths: number[], rowWidth: number) {
  const top = Math.max(...tops);
  const start = tops.findIndex((t) => t === top);
  const fill = widths.slice(start).reduce((a, b) => a + b, 0) / rowWidth;
  return { start, keep: start === 0 || fill >= MIN_FILL };
}

export function FlushRows() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const grid = marker.current?.previousElementSibling as HTMLElement | null;
    if (!grid) return;
    const imgs = [...grid.querySelectorAll<HTMLElement>(":scope > img")];
    const fit = () => {
      grid.removeAttribute("data-flush");
      imgs.forEach((img) => (img.style.display = ""));
      const { start, keep } = lastRow(
        imgs.map((i) => i.offsetTop),
        imgs.map((i) => i.offsetWidth),
        grid.clientWidth,
      );
      if (!keep) imgs.slice(start).forEach((img) => (img.style.display = "none"));
      // Without the filler, whichever row is now last stretches to the edge.
      grid.setAttribute("data-flush", "");
    };
    fit();
    let width = grid.clientWidth;
    // Only a width change moves photos between rows; skip height-only changes (our own).
    const ro = new ResizeObserver(() => {
      if (grid.clientWidth !== width) (width = grid.clientWidth), fit();
    });
    ro.observe(grid);
    return () => ro.disconnect();
  }, []);
  return <span ref={marker} hidden />;
}

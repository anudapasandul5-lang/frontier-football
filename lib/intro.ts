/* The Home loading screen (plan L6b, reworked 2026-11-27). The crest and
   wordmark cover the hero from the first paint until the 3D arena has drawn
   its first frame, so the hero never shows the poster-to-canvas swap or a
   half-built scene (owner, 2026-11-27: "loads properly ... without staggers
   in the hero"). It runs on every Home load, not only the first visit.

   The decision runs as an inline script before the hero paints, so the cover
   is either there from the first frame or never there. JS off or reduced
   motion means no cover (reduced motion draws one still frame anyway). */
export const introScript = `if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) window.document.documentElement.setAttribute("data-intro", "");`;

/* Shortest time the cover stays up, so the crest and wordmark finish their
   wipe instead of flashing by on a fast, cached load. */
export const INTRO_MIN_MS = 900;

/* Lift the cover: once the hero is ready, but never before INTRO_MIN_MS from
   navigation start. `now` is ms since navigation start (performance.now()). */
export function liftIntroAfter(now: number) {
  return Math.max(0, INTRO_MIN_MS - now);
}

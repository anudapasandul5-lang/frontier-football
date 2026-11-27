/* The arena camera path (PRD-arena-site.md, sections 12-13). Every page is a
   list of Stops in the one shared arena; scrolling moves a continuous
   progress value p from 0 (first stop) to stops.length - 1 (last stop).
   Between two stops the camera eases with a plateau, so each chapter gets a
   settled reading composition and the travel happens between chapters.

   World axes (lib/arena.js): pitch lines 40 x 24 centred on the origin, long
   axis x, goals at x = +-20, the stand and tunnel behind the far touchline
   (z < -12), the media boards along the near touchline (z = +14.6), the
   photo concourse behind the east goal (x > 24), the entrance gate beyond the
   west end. y is up; units are roughly metres. Pure data and maths, no three.js,
   so the whole journey is testable. */

export type Vec3 = [number, number, number];
export type Stop = {
  /** Camera position. */
  cam: Vec3;
  /** Point the camera looks at. */
  look: Vec3;
  /** Vertical field of view on a landscape screen, degrees. */
  fov: number;
  /** Where the Ball rests at this stop; `float` hovers and spins like the hero. */
  ball: Vec3 | null;
  float?: boolean;
};

export type Location =
  | "home"
  | "who"
  | "series"
  | "events"
  | "gallery"
  | "album"
  | "community"
  | "collaborate"
  | "contact"
  | "missing";

const HOVER: Vec3 = [0, 2.15, 0];
/** Once it lands the Ball shrinks to this scale (unit radius), so it sits on the
 *  turf at this height and is in proportion with 3 x 2 m goals. */
export const REST = 0.4;

/** The accepted hero pose (lib/arena.js before 2026-11-26): never move it. */
export const HERO: Stop = { cam: [0, 2.1, 13.5], look: [0, 1.55, 0], fov: 28, ball: HOVER, float: true };

export const STOPS: Record<Location, Stop[]> = {
  // Arena, Story, Competitions, Matchday photos, Community, Reach/partners, Closing.
  home: [
    HERO,
    // 2026-11-27 rebuild: kickoff lands on the centre spot and the camera rises to a top-down pitch,
    // which hands over to the drawn pitch below the hero (direction A).
    { cam: [0.01, 30, 0.6], look: [0, 0, 0], fov: 44, ball: [0, REST, 0] },
    { cam: [13, 10.5, 15], look: [-3, 0, -1.5], fov: 40, ball: [0, REST, 0] },
    { cam: [11.5, 2.3, 4.6], look: [27, 2.6, -0.6], fov: 44, ball: [21, REST, 0] },
    { cam: [3.5, 4.6, 2.5], look: [8.5, 6.4, -18], fov: 38, ball: [8.5, REST, -12.6] },
    { cam: [-18, 1.35, 9.8], look: [4, 0.9, 14.6], fov: 40, ball: [-9, REST, 12.2] },
    { cam: [0, 5.6, 25], look: [0, 1.5, 0], fov: 32, ball: HOVER, float: true },
  ],
  // Players' tunnel: walk out of the tunnel, the history wall, the pitch.
  who: [
    { cam: [-10, 1.7, -23.6], look: [-10, 1.5, -12], fov: 50, ball: null },
    { cam: [-11.2, 1.75, -19.6], look: [-8.4, 1.7, -20.4], fov: 52, ball: null },
    { cam: [-8.5, 2.6, -6], look: [2, 1.6, 2], fov: 42, ball: [0, REST, 0] },
  ],
  // Series area of the honours world: the trophy plinth beside the east goal.
  series: [
    { cam: [11.2, 2.4, 6.4], look: [17.6, 1.3, 11.4], fov: 42, ball: [15.4, REST, 11.6] },
    { cam: [11.5, 3.2, 3.2], look: [17.2, 1.6, 13.4], fov: 40, ball: null },
    { cam: [6, 6.5, 2], look: [20, 0.6, 0], fov: 38, ball: [21, REST, 0] },
  ],
  // Pitch, scoreboard and honours wall: the tactics camera drops to the touchline.
  events: [
    { cam: [0.01, 34, 0.4], look: [0, 0, 0], fov: 46, ball: [0, REST, 0] },
    { cam: [-14, 3.2, 8], look: [6, 12.5, -16.2], fov: 46, ball: [0, REST, 0] },
    { cam: [14.5, 2.2, 6.5], look: [20, 1.2, 0], fov: 42, ball: [21, REST, 0] },
  ],
  // Photographic concourse: the curved wall behind the east goal.
  gallery: [
    { cam: [12, 2.4, 0], look: [30, 2.6, 0], fov: 46, ball: null },
    { cam: [21.5, 2.6, 4.5], look: [32, 2.6, -2.8], fov: 50, ball: null },
    { cam: [16, 3.2, -6], look: [32, 2.4, 3.5], fov: 46, ball: null },
  ],
  album: [
    { cam: [18, 2.6, 0], look: [31, 2.6, 0], fov: 44, ball: null },
    { cam: [23, 2.6, 0], look: [31, 2.6, 0], fov: 50, ball: null },
    { cam: [16, 3.4, 4], look: [31, 2.2, -3], fov: 46, ball: null },
  ],
  // Terrace and touchline.
  community: [
    { cam: [6, 0.9, -4.5], look: [6.5, 2.1, -20], fov: 44, ball: [8.5, REST, -12.6] },
    { cam: [2, 7.2, -21], look: [2, 0.5, 2], fov: 48, ball: [8.5, REST, -12.6] },
    { cam: [12, 1.6, -9.5], look: [-2, 2.5, -17], fov: 44, ball: [8.5, REST, -12.6] },
  ],
  // Pitchside partner boards and media area.
  collaborate: [
    { cam: [-24, 1.2, 10.4], look: [0, 0.9, 14.6], fov: 38, ball: null },
    { cam: [6, 1.6, 9.5], look: [6, 1.4, 15], fov: 50, ball: [-9, REST, 12.2] },
    { cam: [0, 9, 26], look: [0, 0.8, 0], fov: 36, ball: HOVER, float: true },
  ],
  // Stadium entrance: the gate beyond the west end.
  contact: [
    { cam: [-46, 1.7, 0], look: [-34, 3.0, 0], fov: 44, ball: null },
    { cam: [-41, 1.8, 3], look: [-33, 3.4, 0], fov: 46, ball: null },
    { cam: [-31, 2.2, -1.5], look: [0, 1.6, 0], fov: 36, ball: HOVER, float: true },
  ],
  // Missing page: an empty west goal, the Ball nowhere to be seen.
  missing: [
    { cam: [-12, 1.5, 2.5], look: [-21, 1.2, 0], fov: 42, ball: null },
    { cam: [-13, 1.8, -2], look: [-21, 1.2, 0], fov: 42, ball: null },
  ],
};

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (a: Vec3, b: Vec3, t: number): Vec3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

/** The eased share of the way from one stop to the next. The camera holds for
 *  the first and last `hold` of each segment: those are the reading moments. */
export function travel(f: number, hold = 0.18) {
  return smooth(clamp01((f - hold) / (1 - 2 * hold)));
}

/** Split p into the segment index and the fraction through it. */
export function segment(stops: Stop[], p: number) {
  const max = stops.length - 1;
  const q = Math.min(max, Math.max(0, p));
  const i = Math.min(max - 1, Math.floor(q));
  return { i: Math.max(0, i), f: max === 0 ? 0 : q - Math.max(0, i) };
}

/** Landscape fov widened for portrait screens so each composition still fits.
 *  The hero (stop 0 of home, `keep`) is never widened: its framing is accepted. */
export function fitFov(fov: number, aspect: number, keep = 0) {
  const widen = aspect >= 1.2 ? 1 : Math.min(1.9, (1.2 / Math.max(0.3, aspect)) ** 0.62);
  return lerp(fov * widen, fov, keep);
}

export type Pose = { cam: Vec3; look: Vec3; fov: number };

export function cameraAt(stops: Stop[], p: number, aspect = 16 / 9, reduced = false): Pose {
  if (stops.length === 1 || reduced) {
    const s = stops[Math.round(Math.min(stops.length - 1, Math.max(0, p)))];
    return { cam: s.cam, look: s.look, fov: fitFov(s.fov, aspect, s === HERO ? 1 : 0) };
  }
  const { i, f } = segment(stops, p);
  const a = stops[i], b = stops[i + 1];
  const t = travel(f);
  // Lift the camera a little mid-travel so long moves read as a crane, not a slide.
  const arc = Math.sin(Math.PI * t) * Math.min(2.4, Math.hypot(b.cam[0] - a.cam[0], b.cam[2] - a.cam[2]) * 0.08);
  const cam = mix(a.cam, b.cam, t);
  cam[1] += arc;
  const keep = (a === HERO ? 1 - t : 0) + (b === HERO ? t : 0);
  return { cam, look: mix(a.look, b.look, t), fov: fitFov(lerp(a.fov, b.fov, t), aspect, keep) };
}

/** Kickoff (home, between the Arena and Story stops): the hovering Ball drops
 *  onto the centre spot, bounces once and rolls towards the tunnel. Returns
 *  the Ball's centre and how hard the pitch pulses at this moment (0-1). */
export function kickoff(f: number): { ball: Vec3; pulse: number; lights: number; float: number; scale: number } {
  const land = 0.2, settle = 0.4, end: Vec3 = STOPS.home[1].ball!;
  let ball: Vec3;
  if (f <= land) {
    const u = f / land;
    // Falls under gravity: slow off the hover, fastest at the turf.
    ball = [0, lerp(HOVER[1], REST, u * u), 0];
  } else if (f <= settle) {
    // One small bounce, a parabola between the two touches.
    const u = (f - land) / (settle - land);
    ball = [0, REST + 0.35 * (1 - (u * 2 - 1) ** 2), 0];
  } else {
    const u = smooth((f - settle) / (1 - settle));
    ball = [lerp(0, end[0], u), REST, lerp(0, end[2], u)];
  }
  // The pulse peaks at the landing and runs out across the pitch.
  const pulse = f < land ? 0 : clamp01(1 - (f - land) / 0.45);
  // Floodlights and boards switch on from the landing.
  const lights = smooth(clamp01((f - land) / 0.35));
  const float = 1 - clamp01(f / land);
  return { ball, pulse, lights, float, scale: lerp(REST, 1, smooth(float)) };
}

/** The Ball's centre at progress p, plus how much it hovers (1 = hero bob/spin). */
export function ballAt(location: Location, p: number, reduced = false) {
  const stops = STOPS[location];
  if (reduced || stops.length === 1) {
    const s = stops[Math.round(Math.min(stops.length - 1, Math.max(0, p)))];
    const hover = s.float ? 1 : 0;
    return { ball: s.ball, float: hover, pulse: 0, lights: location === "home" && p < 0.5 ? 0 : 1, scale: lerp(REST, 1, hover) };
  }
  const { i, f } = segment(stops, p);
  if (location === "home" && i === 0) return kickoff(f);
  const a = stops[i], b = stops[i + 1];
  const t = travel(f, 0.12);
  const float = lerp(a.float ? 1 : 0, b.float ? 1 : 0, t);
  if (!a.ball || !b.ball) {
    const only = (t < 0.5 ? a.ball : b.ball) ?? null;
    return { ball: only, float, pulse: 0, lights: 1, scale: lerp(REST, 1, float) };
  }
  // Rolling legs stay on the turf; a leg to or from a hover lifts off and grows smoothly.
  const at = mix(a.ball, b.ball, t);
  return { ball: at, float, pulse: 0, lights: 1, scale: lerp(REST, 1, float) };
}

/** Floodlights for the whole page: off only for the untouched home hero. */
export function lightsAt(location: Location, p: number, reduced = false) {
  return ballAt(location, p, reduced).lights;
}

/** Map the scroll position to progress, given the scrollY at which each stop's
 *  section is centred (`anchors`, ascending). Linear between anchors. */
export function progressFromScroll(anchors: number[], y: number) {
  if (anchors.length < 2) return 0;
  if (y <= anchors[0]) return 0;
  for (let i = 1; i < anchors.length; i++) {
    if (y <= anchors[i]) {
      const span = anchors[i] - anchors[i - 1];
      return i - 1 + (span > 0 ? (y - anchors[i - 1]) / span : 1);
    }
  }
  return anchors.length - 1;
}

/* Curated Frontier Football highlights for the 3D Hero Ball.
   Each of the 18 enclosed sections of the Frontier Football ball logo holds
   one dedicated highlight photograph, paired with its true dominant colour
   (extracted via sharp) so clicking any section shifts the solid hero canvas
   and automatically adapts text + Nav contrast. */

export type HeroTone = "dark" | "light";

export type HeroSphereItem = {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  href: string;
  /** True dominant hex colour extracted from the photo. */
  color: string;
  /** "dark" = dark background (use white text); "light" = bright background (use dark ink). */
  tone: HeroTone;
};

/** Exact bounding box and centre of one enclosed window in ball-cell-ids.png (512x512). */
export type BallCellMeta = {
  id: number;
  /** Normalized image-space box [0..1] (x left->right, y top->bottom). */
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  /** Centre in orthographic ball UV space (u left->right, v bottom->top). */
  cx: number;
  cy: number;
};

export const HERO_REST_BG = "#0a0a0a";

/** WCAG relative luminance check: returns "light" when dark ink reads better on hex. */
export function toneForHex(hex: string): HeroTone {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const lum = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  return lum > 0.36 ? "light" : "dark";
}

/** Exact 18 enclosed cells extracted from public/brand/ball-symbol.webp, sorted largest-first. */
export const BALL_CELLS: BallCellMeta[] = [
  // 4 big hero windows framing FRONTIER FOOTBALL
  { id: 1, x0: 0.5996, y0: 0.1699, x1: 0.8672, y1: 0.3535, cx: 0.7324, cy: 0.7393 },
  { id: 2, x0: 0.1328, y0: 0.1699, x1: 0.4004, y1: 0.3535, cx: 0.2656, cy: 0.7393 },
  { id: 3, x0: 0.5820, y0: 0.6543, x1: 0.8496, y1: 0.8438, cx: 0.7148, cy: 0.2520 },
  { id: 4, x0: 0.1504, y0: 0.6543, x1: 0.4180, y1: 0.8438, cx: 0.2832, cy: 0.2520 },
  // 2 mid-side equator windows
  { id: 5, x0: 0.0117, y0: 0.3945, x1: 0.0977, y1: 0.6074, cx: 0.0537, cy: 0.5000 },
  { id: 6, x0: 0.9023, y0: 0.3945, x1: 0.9883, y1: 0.6074, cx: 0.9443, cy: 0.5000 },
  // 12 outer curved sections completing the ball silhouette
  { id: 7, x0: 0.5625, y0: 0.0605, x1: 0.7793, y1: 0.1895, cx: 0.6699, cy: 0.8760 },
  { id: 8, x0: 0.2207, y0: 0.0605, x1: 0.4375, y1: 0.1895, cx: 0.3281, cy: 0.8760 },
  { id: 9, x0: 0.0938, y0: 0.7520, x1: 0.3379, y1: 0.9336, cx: 0.2148, cy: 0.1582 },
  { id: 10, x0: 0.6621, y0: 0.7520, x1: 0.9063, y1: 0.9336, cx: 0.7832, cy: 0.1582 },
  { id: 11, x0: 0.0820, y0: 0.0664, x1: 0.3340, y1: 0.2637, cx: 0.2070, cy: 0.8359 },
  { id: 12, x0: 0.6660, y0: 0.0664, x1: 0.9180, y1: 0.2637, cx: 0.7910, cy: 0.8359 },
  { id: 13, x0: 0.2637, y0: 0.8340, x1: 0.4434, y1: 0.9395, cx: 0.3525, cy: 0.1143 },
  { id: 14, x0: 0.5566, y0: 0.8340, x1: 0.7363, y1: 0.9395, cx: 0.6455, cy: 0.1143 },
  { id: 15, x0: 0.0254, y0: 0.5996, x1: 0.1777, y1: 0.7793, cx: 0.1006, cy: 0.3115 },
  { id: 16, x0: 0.8223, y0: 0.5996, x1: 0.9746, y1: 0.7793, cx: 0.8975, cy: 0.3115 },
  { id: 17, x0: 0.0234, y0: 0.2539, x1: 0.1406, y1: 0.4063, cx: 0.0811, cy: 0.6709 },
  { id: 18, x0: 0.8594, y0: 0.2539, x1: 0.9766, y1: 0.4063, cx: 0.9170, cy: 0.6709 },
];

const RAW_ITEMS: Omit<HeroSphereItem, "tone">[] = [
  // First 4 sit in the 4 large hero windows around FRONTIER FOOTBALL
  {
    id: "ground-zero-1",
    src: "/pages/story-ground-zero-1.webp",
    alt: "Two players race for the ball in a women's match at Ground 0",
    title: "Ground 0",
    subtitle: "Where it started · 2024",
    href: "/albums/frontier-futsal",
    color: "#c7d68e",
  },
  {
    id: "szn-6-drive",
    src: "/pages/story-4x4-1.webp",
    alt: "A player drives forward behind the net at 4 x 4 Series SZN 6",
    title: "4 x 4 Series SZN 6",
    subtitle: "Athlete 360",
    href: "/albums/szn-6",
    color: "#384e71",
  },
  {
    id: "szn-5-trophy",
    src: "/home/moment-trophy.webp",
    alt: "Players raise the trophy together after 4 x 4 Series SZN 5",
    title: "4 x 4 Series SZN 5",
    subtitle: "Champions · Panadura FC",
    href: "/albums/szn-5",
    color: "#af8f72",
  },
  {
    id: "wa-final-esp-arg",
    src: "/gallery/highlights/wa-final-esp-arg/9.webp",
    alt: "Supporters celebrate during the Spain v Argentina World Cup Final watch party",
    title: "Spain v Argentina Watch Party",
    subtitle: "World Cup Final",
    href: "/albums/wa-final-esp-arg",
    color: "#c81d11",
  },
  // Remaining 14 fill every outer section 1-to-1
  {
    id: "wa-semi-esp-fra",
    src: "/pages/story-watch-1.webp",
    alt: "A supporter punches the air at the Spain v France watch party",
    title: "Spain v France Watch Party",
    subtitle: "Semi-Final Night",
    href: "/albums/wa-semi-esp-fra",
    color: "#d2d3f3",
  },
  {
    id: "szn-4-cover",
    src: "/gallery/highlights/szn-4/258.webp",
    alt: "Match action on turf during 4 x 4 Series SZN 4",
    title: "4 x 4 Series SZN 4",
    subtitle: "Athlete 360",
    href: "/albums/szn-4",
    color: "#8ab26e",
  },
  {
    id: "frontier-crimson",
    src: "/gallery/p10.webp",
    alt: "Match night energy under the floodlights at Frontier Football",
    title: "Frontier Nights",
    subtitle: "Colombo",
    href: "/gallery",
    color: "#b30c18",
  },
  {
    id: "szn-4-greeting",
    src: "/who/szn4-greeting.webp",
    alt: "Players greet each other on the pitch at 4 x 4 Series SZN 4",
    title: "4 x 4 Series SZN 4",
    subtitle: "Respect on the pitch",
    href: "/albums/szn-4",
    color: "#0d344f",
  },
  {
    id: "szn-6-keeper",
    src: "/pages/story-4x4-2.webp",
    alt: "A goalkeeper waits beside the ball at 4 x 4 Series SZN 6",
    title: "4 x 4 Series SZN 6",
    subtitle: "World Cup Edition",
    href: "/albums/szn-6",
    color: "#6e908d",
  },
  {
    id: "celebration",
    src: "/home/moment-celebration.webp",
    alt: "Players celebrate together on the pitch",
    title: "Frontier Community",
    subtitle: "Colombo",
    href: "/community",
    color: "#467452",
  },
  {
    id: "wa-norway-england",
    src: "/gallery/highlights/wa-norway-england/104.webp",
    alt: "Supporters gathered at the Norway v England watch party",
    title: "Norway v England Watch Party",
    subtitle: "Watch-Along",
    href: "/albums/wa-norway-england",
    color: "#7b503a",
  },
  {
    id: "division-0",
    src: "/gallery/highlights/division-0/60.webp",
    alt: "Players and friends follow a Division 0 match at Pixels N Pints",
    title: "Division 0",
    subtitle: "FC 26 · Pixels N Pints",
    href: "/albums/division-0",
    color: "#162b31",
  },
  {
    id: "moment-goal",
    src: "/home/moment-goal.webp",
    alt: "A strike on goal under the floodlights",
    title: "4 x 4 Series",
    subtitle: "Under the lights",
    href: "/gallery",
    color: "#305672",
  },
  {
    id: "szn-3-cover",
    src: "/gallery/highlights/szn-3/438.webp",
    alt: "Match night moments from 4 x 4 Series SZN 3",
    title: "4 x 4 Series SZN 3",
    subtitle: "Athlete 360",
    href: "/albums/szn-3",
    color: "#583f33",
  },
  {
    id: "ground-zero-2",
    src: "/pages/story-ground-zero-2.webp",
    alt: "A player drives at two defenders at Ground 0",
    title: "Ground 0",
    subtitle: "Colombo · 2024",
    href: "/albums/frontier-futsal",
    color: "#87ac6c",
  },
  {
    id: "wa-ucl-final",
    src: "/gallery/highlights/wa-ucl-final-night/23.webp",
    alt: "Crowd watching the UEFA Champions League Final night together",
    title: "UCL Final Night",
    subtitle: "Watch-Along",
    href: "/albums/wa-ucl-final-night",
    color: "#5e3326",
  },
  {
    id: "szn-6-fence",
    src: "/pages/story-4x4-3.webp",
    alt: "Players battle for the ball through the fence at 4 x 4 Series SZN 6",
    title: "4 x 4 Series SZN 6",
    subtitle: "Ringside",
    href: "/albums/szn-6",
    color: "#6c8866",
  },
  {
    id: "wa-table",
    src: "/pages/story-watch-3.webp",
    alt: "Supporters share a table at the World Cup final watch party",
    title: "Watch Parties",
    subtitle: "Colombo Nights",
    href: "/albums/wa-final-esp-arg",
    color: "#3d3f1c",
  },
];

export const HERO_SPHERE_ITEMS: HeroSphereItem[] = RAW_ITEMS.map((item) => ({
  ...item,
  tone: toneForHex(item.color),
}));

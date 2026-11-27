import type * as Three from "three";

/* The Ball (CONTEXT.md): the Lockup wrapped on a real sphere, in four Parts.

   The logo is drawn as an orthographic view of a sphere, so a point on the
   unit sphere at (x, y, z) shows the logo pixel at (0.5 + 0.5x, 0.5 + 0.5y).
   The front half (z > 0) carries the Lockup, wordmark included (owner,
   2026-11-24: spin the full logo); the back half carries the Symbol, mirrored
   so it reads the right way round from behind. The masks are white-on-black
   alpha maps (public/brand), cut with alphaTest, so the gaps are real holes.

   Each Part is one quarter (sign of x, sign of y) of the sphere, front and
   back, so it can fly apart and back together on its own.

   shortcut: the masks are traced from the 7677px PNG; swap in the designer's
   SVG export when it arrives (launch blocker 2). */

export const BALL_YELLOW = 0xffea00;

/** UVs from position: the orthographic projection the logo was drawn in. */
export function sphereUv(x: number, y: number, z: number): [number, number] {
  return [0.5 + 0.5 * (z >= 0 ? x : -x), 0.5 + 0.5 * y];
}

/** Which Part (0-3) a quarter belongs to: 0 top-left, 1 top-right, 2 bottom-left, 3 bottom-right. */
export function partIndex(x: number, y: number) {
  return (y >= 0 ? 0 : 2) + (x >= 0 ? 1 : 0);
}

/** Spin angle (radians) at time t seconds: the Ball rests facing front, so the
 *  wordmark reads, then makes one eased full turn at the end of each period.
 *  A nonstop spin showed the back or side most of the time (owner, 2026-11-24:
 *  "the hero is off"). */
export function spinAngle(t: number, period = 9, turn = 2.2) {
  const cycle = Math.floor(t / period);
  const p = Math.max(0, Math.min(1, (t - cycle * period - (period - turn)) / turn));
  const eased = p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
  return (cycle + eased) * 2 * Math.PI;
}

export async function buildBall(THREE: typeof Three, segments = 48) {
  const loader = new THREE.TextureLoader();
  const [lockup, symbol] = await Promise.all([
    loader.loadAsync("/brand/ball-lockup.webp"),
    loader.loadAsync("/brand/ball-symbol.webp"),
  ]);
  const material = (map: Three.Texture) =>
    new THREE.MeshStandardMaterial({
      color: BALL_YELLOW,
      alphaMap: map,
      alphaTest: 0.5,
      // Soft cut edges under MSAA; without it the holes show stair-steps.
      alphaToCoverage: true,
      // Front faces only: the far half's pattern would show through the
      // holes and tangle the mark (checked on screen 2026-11-24).
      side: THREE.FrontSide,
      metalness: 0.2,
      roughness: 0.45,
    });
  const front = material(lockup);
  const back = material(symbol);

  const group = new THREE.Group();
  const parts = [0, 1, 2, 3].map(() => {
    const part = new THREE.Group();
    group.add(part);
    return part;
  });
  const geometries: Three.BufferGeometry[] = [];

  // Eight pieces: four longitude quarters by two latitude halves. Each one
  // sits wholly inside one (x, y, z) octant, so its centre says where it goes.
  for (let q = 0; q < 4; q++) {
    for (let h = 0; h < 2; h++) {
      const g = new THREE.SphereGeometry(1, segments / 4, segments / 4, (q * Math.PI) / 2, Math.PI / 2, (h * Math.PI) / 2, Math.PI / 2);
      const pos = g.attributes.position;
      const uv = g.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const [u, v] = sphereUv(pos.getX(i), pos.getY(i), Math.sin(((q + 0.5) * Math.PI) / 2));
        uv.setXY(i, u, v);
      }
      g.computeBoundingSphere();
      const c = g.boundingSphere!.center;
      const facing = Math.sin(((q + 0.5) * Math.PI) / 2) >= 0;
      parts[partIndex(c.x, c.y)].add(new THREE.Mesh(g, facing ? front : back));
      geometries.push(g);
    }
  }

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    front.dispose();
    back.dispose();
    lockup.dispose();
    symbol.dispose();
  };
  return { group, parts, dispose };
}

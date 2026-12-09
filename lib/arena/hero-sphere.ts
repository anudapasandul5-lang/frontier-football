import type { HeroSphereItem } from "@/lib/hero-sphere-data";

export type HeroSphereVariant = "default" | "a" | "b" | "c";

export type HeroSphereController = {
  focus(index: number | null): void;
  setVariant(variant: HeroSphereVariant): void;
  dispose(): void;
};

type MountOptions = {
  items: HeroSphereItem[];
  variant?: HeroSphereVariant;
  onReady?: () => void;
  onFocusChange?: (index: number | null) => void;
  onHoverChange?: (index: number | null) => void;
};

const CORE_VERT = /* glsl */ `
  varying vec3 vViewNormal;
  varying vec3 vViewPos;
  varying float vLat;

  void main() {
    vLat = normalize(position).y;
    vViewNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

/**
 * Solid matte-obsidian football core sitting just beneath the curved photo panels.
 * Gives the spinning sphere unmistakable solid match-ball volume and defines a
 * clean dark equatorial sash for the FRONTIER FOOTBALL wordmark.
 */
const CORE_FRAG = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vViewNormal;
  varying vec3 vViewPos;
  varying float vLat;

  void main() {
    // Crest look (owner, 2026-12-10): Racing Yellow shows through the gaps between the
    // rounded photo cells as the logo's lines, top and bottom, and spins with them.
    // The waist behind the wordmark stays black and still-looking (it is latitude-only).
    float lat = abs(vLat);
    float yellow = smoothstep(0.196, 0.204, lat); // sash edge at about 11.5deg
    // The crest outline: a yellow ring all round the silhouette, waist included.
    float ndv = max(dot(normalize(vViewNormal), normalize(vViewPos)), 0.0);
    yellow = max(yellow, 1.0 - smoothstep(0.16, 0.2, ndv));
    float shade = 0.72 + 0.28 * max(normalize(vViewNormal).z, 0.0);
    gl_FragColor = vec4(vec3(1.0, 0.918, 0.0) * yellow * shade, uOpacity);
  }
`;

const WORDMARK_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const WORDMARK_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.01) discard;
    gl_FragColor = vec4(tex.rgb, tex.a * uOpacity);
    #include <colorspace_fragment>
  }
`;

const WORDMARK_BLOOM_FRAG = /* glsl */ `
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float d = length(vec2(p.x * 0.72, p.y * 1.55));
    float glow = exp(-d * d * 2.8) * uOpacity;
    if (glow < 0.004) discard;
    gl_FragColor = vec4(1.0, 0.9176, 0.0, glow);
  }
`;

/**
 * Curved Spherical Football Panel Vertex Shader.
 * Every tile sits directly on the exact mathematical sphere (Rx = Ry = Rz).
 * `aConformalUv` carries per-tile stereographic tangent-plane coordinates so
 * every photograph maps onto the curved sphere with 0% aspect-ratio stretching
 * or latitude keystone pinch. Hover gently lifts the curved tile along its
 * sphere normal; click smoothly un-curves and zooms it front-and-center as a
 * crisp uncropped full-resolution hero print.
 */
const TILE_VERT = /* glsl */ `
  attribute vec2 aConformalUv;

  uniform float uPop;
  uniform float uExpand;
  uniform float uFocus;
  uniform vec2 uFocusSize;
  uniform vec3 uFocusPos;

  varying vec2 vUv;
  varying vec2 vConformalUv;
  varying vec3 vWorldPos;
  varying vec3 vNormalDir;

  void main() {
    vUv = uv;
    vConformalUv = aConformalUv;

    vec3 nDir = normalize(position);
    vec3 globePos = position * uExpand + nDir * uPop;

    vec4 globeWorld = modelMatrix * vec4(globePos, 1.0);
    vNormalDir = normalize(mat3(modelMatrix) * nDir);

    vec3 flatWorld = uFocusPos + vec3((uv.x - 0.5) * uFocusSize.x, (uv.y - 0.5) * uFocusSize.y, 0.0);
    vec3 finalWorld = mix(globeWorld.xyz, flatWorld, uFocus);
    vWorldPos = finalWorld;

    gl_Position = projectionMatrix * viewMatrix * vec4(finalWorld, 1.0);
  }
`;

/**
 * Borderless Curved & Rounded Editorial Panel Fragment Shader.
 * Physical sphere-metric SDF rounded corners (uniform circular corner radius
 * at every latitude with zero polar pinching), strictly conformal stereographic
 * UV fitting (zero photo stretch anywhere on the globe), true full-quality sRGB
 * output, and clean 3D spherical rim shading.
 */
const TILE_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uHasMap;
  uniform float uConformalAspect;
  uniform float uImgAspect;
  uniform float uBallR;
  uniform float uPhiCenter;
  uniform float uSpanTheta;
  uniform float uSpanPhi;
  uniform float uPhysRadius;
  uniform float uOpacity;
  uniform float uBrightness;
  uniform float uHover;
  uniform float uFocus;
  uniform float uRimDof;
  uniform vec3 uFallback;

  varying vec2 vUv;
  varying vec2 vConformalUv;
  varying vec3 vWorldPos;
  varying vec3 vNormalDir;

  float roundedBoxSDF(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    // True physical arc-length coordinates on the curved sphere so every corner
    // is an exact circle with zero latitude keystone pinch
    float phi = uPhiCenter + (vUv.y - 0.5) * uSpanPhi;
    float halfW = uBallR * max(0.08, cos(phi)) * 0.5 * uSpanTheta;
    float halfH = uBallR * 0.5 * uSpanPhi;
    vec2 bSphere = vec2(halfW, halfH);
    vec2 pSphere = vec2((vUv.x - 0.5) * 2.0 * halfW, (vUv.y - 0.5) * 2.0 * halfH);
    float rSphere = min(uPhysRadius, min(halfW, halfH) * 0.5);

    vec2 bFlat = 0.5 * vec2(uImgAspect, 1.0);
    vec2 pFlat = (vUv - 0.5) * vec2(uImgAspect, 1.0);
    float rFlat = 0.036;

    vec2 p = mix(pSphere, pFlat, uFocus);
    vec2 b = mix(bSphere, bFlat, uFocus);
    float cornerR = mix(rSphere, rFlat, uFocus);

    float d = roundedBoxSDF(p, b, cornerR);
    float aa = max(fwidth(d) * 1.15, 0.002);
    float mask = 1.0 - smoothstep(-aa, aa, d);
    if (mask <= 0.002) discard;

    // Strictly conformal stereographic UV mapping on the curved sphere (zero stretch);
    // full uncropped frame on focus
    vec2 uv = vUv;
    if (uFocus < 0.999) {
      vec2 coverUv = vConformalUv;
      if (uImgAspect > uConformalAspect) {
        float s = uConformalAspect / uImgAspect;
        coverUv.x = (vConformalUv.x - 0.5) * s + 0.5;
      } else {
        float s = uImgAspect / uConformalAspect;
        coverUv.y = (vConformalUv.y - 0.5) * s + 0.5;
      }
      uv = mix(coverUv, vUv, uFocus);
    }

    vec3 N = normalize(vNormalDir);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 Lkey = normalize(vec3(0.18, 0.45, 0.95));
    float ndl = max(dot(N, Lkey), 0.0);
    float ndv = max(dot(N, V), 0.0);

    // Optional cinema depth-of-field peripheral blur & atmospheric vignette (Variant C)
    float dofEdge = (1.0 - smoothstep(0.24, 0.72, ndv)) * uRimDof * (1.0 - uFocus);
    vec3 col = uHasMap > 0.5 ? texture2D(uMap, uv, dofEdge * 3.4).rgb : uFallback;

    // Preserve 100% natural full-quality colour saturation; gentle pop on hover/focus
    float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
    float sat = mix(1.0 - dofEdge * 0.18, 1.04, max(uHover, uFocus));
    col = mix(vec3(luma), col, sat);

    float limbShade = smoothstep(0.02, mix(0.46, 0.66, uRimDof), ndv);
    float rimFade = mix(1.0, smoothstep(0.06, 0.52, ndv), uRimDof);
    float sphereShade = mix((0.46 + 0.54 * limbShade) * (0.86 + 0.16 * ndl) * (0.55 + 0.45 * rimFade), 1.0, uFocus);
    col *= uBrightness * sphereShade;

    // Subtle specular lift on hover (zero outline borderlines)
    float sheen = smoothstep(0.68, -0.35, vUv.x * 0.62 - vUv.y * 0.58) * (0.015 + 0.07 * uHover) * (1.0 - uFocus * 0.85);
    col += vec3(sheen);

    // Crest outline ring at the silhouette (matches the core ring behind).
    float ring = (1.0 - smoothstep(0.16, 0.2, ndv)) * (1.0 - uFocus);
    col = mix(col, vec3(1.0, 0.823, 0.0), ring); // linear value of #FFEA00 (output is sRGB-encoded)

    gl_FragColor = vec4(col, mask * uOpacity);
    #include <colorspace_fragment>
  }
`;

function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Build a subdivided spherical patch BufferGeometry sitting on a PERFECT sphere
 * of uniform radius `radius` at `(thetaCenter, phiCenter)`, together with per-vertex
 * stereographic tangent-plane UVs (`aConformalUv`) so photographs map onto the curved
 * spherical surface with 0% stretching or trapezoidal keystone distortion.
 */
function buildSphericalPatchGeometry(
  THREE: typeof import("three"),
  radius: number,
  thetaCenter: number,
  phiCenter: number,
  spanTheta: number,
  spanPhi: number,
  segX = 18,
  segY = 14,
): { geo: import("three").BufferGeometry; conformalAspect: number } {
  const geo = new THREE.PlaneGeometry(1, 1, segX, segY);
  const pos = geo.attributes.position;

  // Orthonormal tangent basis at the tile centre
  const cosPhiC = Math.cos(phiCenter);
  const sinPhiC = Math.sin(phiCenter);
  const sinThetaC = Math.sin(thetaCenter);
  const cosThetaC = Math.cos(thetaCenter);

  const nx = cosPhiC * sinThetaC;
  const ny = sinPhiC;
  const nz = cosPhiC * cosThetaC;

  // East unit tangent
  const tex = cosThetaC;
  const tez = -sinThetaC;

  // North unit tangent
  const tnx = -sinPhiC * sinThetaC;
  const tny = cosPhiC;
  const tnz = -sinPhiC * cosThetaC;

  const sxArr = new Float32Array(pos.count);
  const syArr = new Float32Array(pos.count);
  let minSx = Infinity;
  let maxSx = -Infinity;
  let minSy = Infinity;
  let maxSy = -Infinity;

  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i); // -0.5 .. +0.5
    const py = pos.getY(i); // -0.5 .. +0.5
    const theta = thetaCenter + px * spanTheta;
    const phi = phiCenter + py * spanPhi;
    const cosPhi = Math.cos(phi);
    const x = radius * cosPhi * Math.sin(theta);
    const y = radius * Math.sin(phi);
    const z = radius * cosPhi * Math.cos(theta);
    pos.setXYZ(i, x, y, z);

    // Conformal stereographic projection onto the tile's tangent plane
    const denom = Math.max(0.001, radius + x * nx + y * ny + z * nz);
    const sx = (2 * radius * (x * tex + z * tez)) / denom;
    const sy = (2 * radius * (x * tnx + y * tny + z * tnz)) / denom;
    sxArr[i] = sx;
    syArr[i] = sy;
    if (sx < minSx) minSx = sx;
    if (sx > maxSx) maxSx = sx;
    if (sy < minSy) minSy = sy;
    if (sy > maxSy) maxSy = sy;
  }

  const spanSx = Math.max(0.001, maxSx - minSx);
  const spanSy = Math.max(0.001, maxSy - minSy);
  const conformalUvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    conformalUvs[i * 2] = (sxArr[i] - minSx) / spanSx;
    conformalUvs[i * 2 + 1] = (syArr[i] - minSy) / spanSy;
  }

  geo.setAttribute("aConformalUv", new THREE.BufferAttribute(conformalUvs, 2));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();

  return { geo, conformalAspect: spanSx / spanSy };
}

type GlobeTile = {
  tileIndex: number;
  itemIndex: number;
  mesh: import("three").Mesh;
  mat: import("three").ShaderMaterial;
  geo: import("three").BufferGeometry;
  centerLocal: import("three").Vector3;
  hoverAmount: number;
  focusAmount: number;
};

type RowSpec = {
  phiDeg: number;
  spanPhiDeg: number;
  count: number;
  gapThetaDeg: number;
  phaseOffset: number;
  itemStart: number;
};

/**
 * Six tightly fitted spherical latitude rows (3 full rows above, 3 full rows below)
 * closing cleanly up to both poles (±77°). Leaves a crisp, unbroken matte-obsidian
 * equatorial sash for the FRONTIER FOOTBALL wordmark so photos never fade or collide
 * into the letters while the entire round ball spins smoothly.
 */
const FOOTBALL_ROWS: RowSpec[] = [
  // Crest halves (owner, 2026-12-10): the bottom mirrors the top, and every gap is about
  // 0.08 units on the ball so the yellow core shows through as even, logo-weight lines.
  // Rows run 12.5deg to 78deg; the black waist (under 11.5deg) holds the still wordmark.
  { phiDeg: 68.5, spanPhiDeg: 19.0, count: 5, gapThetaDeg: 5.0, phaseOffset: 0.2, itemStart: 0 },
  { phiDeg: 46.25, spanPhiDeg: 21.5, count: 9, gapThetaDeg: 2.8, phaseOffset: 0.5, itemStart: 5 },
  { phiDeg: 23.25, spanPhiDeg: 21.5, count: 12, gapThetaDeg: 2.0, phaseOffset: 0.0, itemStart: 11 },
  { phiDeg: -23.25, spanPhiDeg: 21.5, count: 12, gapThetaDeg: 2.0, phaseOffset: 0.5, itemStart: 3 },
  { phiDeg: -46.25, spanPhiDeg: 21.5, count: 9, gapThetaDeg: 2.8, phaseOffset: 0.0, itemStart: 9 },
  { phiDeg: -68.5, spanPhiDeg: 19.0, count: 5, gapThetaDeg: 5.0, phaseOffset: 0.7, itemStart: 14 },
];

export async function mountHeroSphere(
  host: HTMLElement,
  signal: AbortSignal,
  options: MountOptions,
): Promise<HeroSphereController | null> {
  const THREE = await import("three");
  if (signal.aborted) return null;

  const phone = host.clientWidth < 768;
  let renderer: InstanceType<typeof THREE.WebGLRenderer>;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    options.onReady?.();
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, phone ? 2 : 2.5));
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 60);
  camera.position.set(0, 0, 8.6);

  // Load crisp FRONTIER FOOTBALL wordmark
  const texLoader = new THREE.TextureLoader();
  let wordmarkTex: InstanceType<typeof THREE.Texture>;
  try {
    wordmarkTex = await texLoader.loadAsync("/brand/wordmark-yellow.webp");
  } catch {
    renderer.dispose();
    renderer.domElement.remove();
    options.onReady?.();
    return null;
  }

  if (signal.aborted) {
    wordmarkTex.dispose();
    renderer.dispose();
    renderer.domElement.remove();
    return null;
  }

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  wordmarkTex.colorSpace = THREE.SRGBColorSpace;
  wordmarkTex.anisotropy = maxAniso;
  wordmarkTex.minFilter = THREE.LinearMipmapLinearFilter;
  wordmarkTex.magFilter = THREE.LinearFilter;
  wordmarkTex.generateMipmaps = true;

  // --- 1. Monumental Perfectly Spherical Spinning Globe (Zoomed In + Bottom Cut-Off) ---
  const BALL_R = 2.68;
  const ballRoot = new THREE.Group();
  scene.add(ballRoot);

  // Solid matte-obsidian football core (perfect round silhouette on all 360°)
  const coreGeo = new THREE.SphereGeometry(BALL_R * 0.985, phone ? 56 : 76, phone ? 56 : 76);
  const coreMat = new THREE.ShaderMaterial({
    vertexShader: CORE_VERT,
    fragmentShader: CORE_FRAG,
    transparent: true,
    depthWrite: true,
    uniforms: {
      uOpacity: { value: 1.0 },
    },
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.renderOrder = 2;
  ballRoot.add(coreMesh);

  // Spinning curved photo panel shell (spins strictly around vertical Y axis)
  const globeGroup = new THREE.Group();
  ballRoot.add(globeGroup);

  const tiles: GlobeTile[] = [];
  const itemTilesMap = new Map<number, GlobeTile[]>();
  const itemTextures = new Map<number, InstanceType<typeof THREE.Texture>>();
  const itemAspects = new Map<number, number>();
  const totalItems = options.items.length;

  // Neighbor-aware distribution so adjacent panels never duplicate
  const assignedPerRow: { theta: number; itemIndex: number }[][] = [];
  const itemUseCount = new Array(totalItems).fill(0);

  let tileCounter = 0;
  for (let rIdx = 0; rIdx < FOOTBALL_ROWS.length; rIdx++) {
    const row = FOOTBALL_ROWS[rIdx];
    const phi = THREE.MathUtils.degToRad(row.phiDeg);
    const spanPhi = THREE.MathUtils.degToRad(row.spanPhiDeg);
    const pitchTheta = (Math.PI * 2) / row.count;
    const spanTheta = pitchTheta - THREE.MathUtils.degToRad(row.gapThetaDeg);

    const rowEntries: { theta: number; itemIndex: number }[] = [];
    const prevRow = rIdx > 0 ? assignedPerRow[rIdx - 1] : [];

    for (let c = 0; c < row.count; c++) {
      const theta = (c + row.phaseOffset) * pitchTheta;

      const forbidden = new Set<number>();
      if (c > 0) forbidden.add(rowEntries[c - 1].itemIndex);
      if (c === row.count - 1 && rowEntries.length > 0) forbidden.add(rowEntries[0].itemIndex);
      for (const prev of prevRow) {
        const dAngle = Math.abs(Math.atan2(Math.sin(theta - prev.theta), Math.cos(theta - prev.theta)));
        if (dAngle < pitchTheta * 1.15) forbidden.add(prev.itemIndex);
      }

      let chosen = (row.itemStart + c) % totalItems;
      let bestScore = Infinity;
      for (let step = 0; step < totalItems; step++) {
        const cand = (row.itemStart + c * 3 + step) % totalItems;
        if (forbidden.has(cand)) continue;
        const score = itemUseCount[cand] * 100 + step;
        if (score < bestScore) {
          bestScore = score;
          chosen = cand;
        }
      }
      itemUseCount[chosen]++;
      rowEntries.push({ theta, itemIndex: chosen });

      const itemIndex = chosen;
      const item = options.items[itemIndex];

      const { geo, conformalAspect } = buildSphericalPatchGeometry(
        THREE,
        BALL_R,
        theta,
        phi,
        spanTheta,
        spanPhi,
        phone ? 14 : 18,
        phone ? 10 : 14,
      );

      const mat = new THREE.ShaderMaterial({
        vertexShader: TILE_VERT,
        fragmentShader: TILE_FRAG,
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide,
        uniforms: {
          uMap: { value: null },
          uHasMap: { value: 0 },
          uConformalAspect: { value: conformalAspect },
          uImgAspect: { value: 1.5 },
          uBallR: { value: BALL_R },
          uPhiCenter: { value: phi },
          uSpanTheta: { value: spanTheta },
          uSpanPhi: { value: spanPhi },
          // Big round corners: the yellow between four corners reads as the crest's star joints.
          uPhysRadius: { value: 0.34 },
          uOpacity: { value: 0.99 },
          uBrightness: { value: 1.0 },
          uHover: { value: 0.0 },
          uFocus: { value: 0.0 },
          uRimDof: { value: 0.0 },
          uPop: { value: 0.0 },
          uExpand: { value: 1.0 },
          uFocusSize: { value: new THREE.Vector2(3.4, 2.2) },
          uFocusPos: { value: new THREE.Vector3(0, 0, 5.5) },
          uFallback: { value: new THREE.Color(item.color).multiplyScalar(0.32) },
        },
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData.tileIndex = tileCounter;
      mesh.frustumCulled = false;
      globeGroup.add(mesh);

      const cosPhi = Math.cos(phi);
      const centerLocal = new THREE.Vector3(
        BALL_R * cosPhi * Math.sin(theta),
        BALL_R * Math.sin(phi),
        BALL_R * cosPhi * Math.cos(theta),
      );

      const tile: GlobeTile = {
        tileIndex: tileCounter,
        itemIndex,
        mesh,
        mat,
        geo,
        centerLocal,
        hoverAmount: 0,
        focusAmount: 0,
      };
      tiles.push(tile);

      const list = itemTilesMap.get(itemIndex) ?? [];
      list.push(tile);
      itemTilesMap.set(itemIndex, list);
      tileCounter++;
    }
    assignedPerRow.push(rowEntries);
  }

  // --- 2. Flat Un-warped FRONTIER FOOTBALL Wordmark Across the Football Waist ---
  // Clean flat plane (exact 816x175 natural 4.6629 aspect) centred in the equatorial
  // sash so the lettering stays sharp and undistorted while the sphere spins behind it.
  const wordmarkGroup = new THREE.Group();
  ballRoot.add(wordmarkGroup);

  const WM_W = 3.84;
  const WM_H = WM_W / 4.6629; // exact 816x175 natural ratio

  const bloomGeo = new THREE.PlaneGeometry(WM_W * 1.18, WM_H * 1.65);
  const bloomMat = new THREE.ShaderMaterial({
    vertexShader: WORDMARK_VERT,
    fragmentShader: WORDMARK_BLOOM_FRAG,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uOpacity: { value: 0.085 },
    },
  });
  const bloomMesh = new THREE.Mesh(bloomGeo, bloomMat);
  bloomMesh.position.set(0, 0, BALL_R + 0.012);
  bloomMesh.renderOrder = 28;
  wordmarkGroup.add(bloomMesh);

  const wordmarkGeo = new THREE.PlaneGeometry(WM_W, WM_H);
  const wordmarkMat = new THREE.ShaderMaterial({
    vertexShader: WORDMARK_VERT,
    fragmentShader: WORDMARK_FRAG,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    uniforms: {
      uMap: { value: wordmarkTex },
      uOpacity: { value: 1.0 },
    },
  });
  const wordmarkMesh = new THREE.Mesh(wordmarkGeo, wordmarkMat);
  wordmarkMesh.position.set(0, 0, BALL_R + 0.028);
  wordmarkMesh.renderOrder = 30;
  wordmarkGroup.add(wordmarkMesh);

  // Load each unique photograph once at full resolution and bind across all matching panels
  options.items.forEach((item, idx) => {
    loadHtmlImage(item.src)
      .then((img) => {
        if (signal.aborted) return;
        const iw = img.naturalWidth || img.width || 1600;
        const ih = img.naturalHeight || img.height || 1067;
        // True exact photograph aspect ratio — never clamped, so zero stretching
        const aspect = iw > 0 && ih > 0 ? iw / ih : 1.5;
        itemAspects.set(idx, aspect);

        const tex = new THREE.Texture(img);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = true;
        tex.needsUpdate = true;
        itemTextures.set(idx, tex);

        const mappedTiles = itemTilesMap.get(idx) ?? [];
        for (const t of mappedTiles) {
          t.mat.uniforms.uMap.value = tex;
          t.mat.uniforms.uHasMap.value = 1;
          t.mat.uniforms.uImgAspect.value = aspect;
        }
      })
      .catch(() => {});
  });

  // --- Pure Spin + Click-to-Zoom State ---
  let activeTileIndex: number | null = null;
  let activeItemIndex: number | null = null;
  let hoveredTileIndex: number | null = null;

  let pointerDownX = 0;
  let pointerDownY = 0;
  let pointerMoved = 0;
  let pointerActive = false;

  let spinYaw = 0.18;
  let currentVariant: HeroSphereVariant = options.variant ?? "default";
  let baseCamZ = 8.55;
  let currentCamZ = 8.55;
  let targetShiftXFrac = 0;
  let targetShiftYFrac = 0.155;
  let currentShiftXFrac = 0;
  let currentShiftYFrac = 0.155;
  let targetPitch = 0;
  let currentPitch = 0;
  let targetRimDof = 0;
  let currentRimDof = 0;
  let lastViewW = 0;
  let lastViewH = 0;
  let isPortrait = false;
  let focusGlobal = 0;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const worldCenter = new THREE.Vector3();

  const bestTileForItem = (itemIdx: number): number => {
    const candidates = itemTilesMap.get(itemIdx);
    if (!candidates || !candidates.length) return 0;
    globeGroup.updateMatrixWorld();
    let best = candidates[0].tileIndex;
    let bestZ = -Infinity;
    for (const c of candidates) {
      worldCenter.copy(c.centerLocal).applyMatrix4(globeGroup.matrixWorld);
      if (worldCenter.z > bestZ) {
        bestZ = worldCenter.z;
        best = c.tileIndex;
      }
    }
    return best;
  };

  const setFocusTile = (tileIdx: number | null) => {
    const nextItem = tileIdx !== null ? tiles[tileIdx]?.itemIndex ?? null : null;
    if (tileIdx === activeTileIndex && nextItem === activeItemIndex) return;
    activeTileIndex = tileIdx;
    activeItemIndex = nextItem;
    options.onFocusChange?.(activeItemIndex);
  };

  const focusByItem = (itemIdx: number | null) => {
    if (itemIdx === null) {
      setFocusTile(null);
      return;
    }
    setFocusTile(bestTileForItem(itemIdx));
  };

  const updatePointerNdc = (clientX: number, clientY: number) => {
    const rect = renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  };

  const pickTile = (): number | null => {
    raycaster.setFromCamera(pointerNdc, camera);
    const meshes = tiles.map((t) => t.mesh);
    const hits = raycaster.intersectObjects(meshes, false);
    if (!hits.length) return null;

    globeGroup.updateMatrixWorld();
    for (const hit of hits) {
      const idx = hit.object.userData.tileIndex as number;
      const tile = tiles[idx];
      if (!tile) continue;
      worldCenter.copy(tile.centerLocal).applyMatrix4(globeGroup.matrixWorld);
      if (worldCenter.z < 0.05) continue;
      return idx;
    }
    return null;
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    pointerActive = true;
    pointerMoved = 0;
    pointerDownX = e.clientX;
    pointerDownY = e.clientY;
    updatePointerNdc(e.clientX, e.clientY);
  };

  const onPointerMove = (e: PointerEvent) => {
    updatePointerNdc(e.clientX, e.clientY);
    if (pointerActive) {
      pointerMoved = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      return;
    }

    if (e.pointerType === "mouse") {
      if (activeTileIndex !== null) {
        renderer.domElement.style.cursor = "pointer";
        return;
      }
      const hit = pickTile();
      if (hit !== hoveredTileIndex) {
        hoveredTileIndex = hit;
        options.onHoverChange?.(hit !== null ? tiles[hit].itemIndex : null);
        renderer.domElement.style.cursor = hoveredTileIndex !== null ? "pointer" : "default";
      }
    }
  };

  const onPointerUp = (e: PointerEvent) => {
    if (!pointerActive) return;
    pointerActive = false;
    updatePointerNdc(e.clientX, e.clientY);

    if (pointerMoved < 10) {
      if (activeTileIndex !== null) {
        setFocusTile(null);
        renderer.domElement.style.cursor = "default";
        return;
      }
      const hit = pickTile();
      if (hit !== null) {
        setFocusTile(hit);
        renderer.domElement.style.cursor = "pointer";
      }
    }
  };

  const onPointerLeave = () => {
    if (hoveredTileIndex !== null) {
      hoveredTileIndex = null;
      options.onHoverChange?.(null);
    }
    renderer.domElement.style.cursor = "default";
  };

  renderer.domElement.style.cursor = "default";
  renderer.domElement.style.touchAction = "pan-y";
  renderer.domElement.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerup", onPointerUp, { passive: true });
  renderer.domElement.addEventListener("pointerleave", onPointerLeave);

  // --- Responsive Zoomed-In & Bottom-Cropped Globe Framing ---
  // Uses camera.setViewOffset so the optical axis stays level on the globe's equator
  // (keeping the FRONTIER FOOTBALL sash perfectly straight and symmetrical) while
  // zooming in larger and anchoring the globe lower so its bottom ~18% cuts off cleanly.
  const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));

  const computeFraming = (snap = false) => {
    const viewW = lastViewW || host.clientWidth || window.innerWidth;
    const viewH = lastViewH || host.clientHeight || window.innerHeight;
    if (!viewW || !viewH) return;
    const aspect = viewW / viewH;
    isPortrait = aspect < 1.02 || viewW < 1024;
    camera.aspect = aspect;

    if (currentVariant === "a") {
      // Option A — Horizon Dome: huge zoomed-in dome rising from the bottom,
      // leaving clean open black sky above for centered headline & buttons
      if (isPortrait) {
        baseCamZ = Math.min(11.8, Math.max(9.0, 5.2 / Math.max(0.43, aspect)));
        targetShiftXFrac = 0;
        targetShiftYFrac = 0.285;
      } else {
        const minCamForHeader = viewH < 840 ? 8.45 * (840 / Math.max(660, viewH)) * 0.97 : 8.45;
        baseCamZ = minCamForHeader;
        targetShiftXFrac = 0;
        targetShiftYFrac = 0.365;
      }
      targetPitch = THREE.MathUtils.degToRad(3.5);
      targetRimDof = 0.15;
    } else if (currentVariant === "b") {
      // Option B — Editorial Split: giant cropped globe anchored right & bottom,
      // giving the left side a wide editorial stage with zero overlap
      if (isPortrait) {
        baseCamZ = Math.min(12.6, Math.max(9.0, 5.7 / Math.max(0.43, aspect)));
        targetShiftXFrac = 0;
        targetShiftYFrac = 0.31; // phones keep the globe low, under the stacked headline
      } else {
        const widthGuard = aspect < 1.48 ? 1.48 / aspect : 1.0;
        const minCamForNav = viewH < 820 ? 7.95 * (820 / Math.max(660, viewH)) * 0.96 : 7.95;
        baseCamZ = Math.max(minCamForNav, 7.95 * Math.min(1.2, widthGuard));
        // Narrower laptops push the globe further right so it clears the left text stack.
        targetShiftXFrac = Math.min(0.29, 0.205 + Math.max(0, 1.6 - aspect) * 0.3);
        // Wordmark sits on the screen's vertical centre, level with the headline block (owner, 2026-12-10).
        targetShiftYFrac = 0;
      }
      targetPitch = THREE.MathUtils.degToRad(1.5);
      targetRimDof = 0.1;
    } else if (currentVariant === "c") {
      // Option C — Cinema Close-Up: ultra-zoomed center match ball cropping bottom & top crown
      // with optical depth-of-field peripheral rim blur and clean lower-third framing
      if (isPortrait) {
        baseCamZ = Math.min(11.2, Math.max(8.6, 4.95 / Math.max(0.43, aspect)));
        targetShiftXFrac = 0;
        targetShiftYFrac = 0.065;
      } else {
        const widthGuard = aspect < 1.38 ? 1.38 / aspect : 1.0;
        baseCamZ = 7.15 * Math.min(1.18, widthGuard);
        targetShiftXFrac = 0;
        targetShiftYFrac = 0.085;
      }
      targetPitch = 0;
      targetRimDof = 1.0;
    } else {
      // Default: zoomed-in center globe with bottom ~18% cut off
      if (isPortrait) {
        baseCamZ = Math.min(12.2, Math.max(9.4, 5.45 / Math.max(0.43, aspect)));
        targetShiftXFrac = 0;
        targetShiftYFrac = 0.145;
      } else {
        const widthGuard = aspect < 1.52 ? 1.52 / aspect : 1.0;
        const minCamForNav = viewH < 840 ? 8.55 * (840 / Math.max(660, viewH)) * 0.96 : 8.55;
        baseCamZ = Math.max(minCamForNav, 8.55 * Math.min(1.24, widthGuard));
        targetShiftXFrac = 0;
        targetShiftYFrac = 0.155;
      }
      targetPitch = 0;
      targetRimDof = 0;
    }

    ballRoot.scale.setScalar(1.0);
    ballRoot.position.set(0, 0, 0);

    // Ensure the FRONTIER FOOTBALL wordmark always fits cleanly inside the visible frame
    const frontDist = Math.max(3.2, baseCamZ - (BALL_R + 0.028));
    const visFrontW = 2 * frontDist * tanHalfFov * aspect;
    const availFrac = !isPortrait && currentVariant === "b" ? Math.max(0.3, (0.5 - targetShiftXFrac) * 2 - 0.06) : 0.84;
    const wmScale = Math.min(1.0, (visFrontW * availFrac) / WM_W);
    wordmarkMesh.scale.setScalar(wmScale);
    bloomMesh.scale.setScalar(wmScale);

    if (snap) {
      currentCamZ = baseCamZ;
      camera.position.z = baseCamZ;
      currentShiftXFrac = targetShiftXFrac;
      currentShiftYFrac = targetShiftYFrac;
      currentPitch = targetPitch;
      currentRimDof = targetRimDof;
    }

    const shiftX = Math.round(viewW * currentShiftXFrac);
    const shiftY = Math.round(viewH * currentShiftYFrac);
    camera.setViewOffset(viewW, viewH, -shiftX, -shiftY, viewW, viewH);
    camera.updateProjectionMatrix();
  };

  const resize = () => {
    const viewW = host.clientWidth || window.innerWidth;
    const viewH = host.clientHeight || window.innerHeight;
    if (!viewW || !viewH) return;
    lastViewW = viewW;
    lastViewH = viewH;
    computeFraming(activeTileIndex === null);
    renderer.setSize(viewW, viewH, false);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  let raf = 0;
  let lastTime = performance.now();
  let readyFired = false;

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    const damp = 1 - Math.exp(-7.6 * dt);
    const hoverDamp = 1 - Math.exp(-10.5 * dt);

    // Pure continuous vertical-axis spin (gently slows on hover for effortless clicks)
    if (activeTileIndex === null && !reducedMotion.matches) {
      const spinSpeed = hoveredTileIndex !== null ? 0.055 : 0.155;
      spinYaw += dt * spinSpeed;
    }

    const wantFocus = activeTileIndex !== null ? 1 : 0;
    focusGlobal += (wantFocus - focusGlobal) * damp;

    const wantCamZ = activeTileIndex !== null ? baseCamZ * 1.03 : baseCamZ;
    currentCamZ += (wantCamZ - currentCamZ) * damp;
    camera.position.z = currentCamZ;

    // Smoothly interpolate view offset, tilt pitch & peripheral depth-of-field when switching variants live
    const shiftDiff =
      Math.abs(targetShiftXFrac - currentShiftXFrac) + Math.abs(targetShiftYFrac - currentShiftYFrac);
    if (shiftDiff > 0.0002 && lastViewW > 0 && lastViewH > 0) {
      currentShiftXFrac += (targetShiftXFrac - currentShiftXFrac) * damp;
      currentShiftYFrac += (targetShiftYFrac - currentShiftYFrac) * damp;
      camera.setViewOffset(
        lastViewW,
        lastViewH,
        -Math.round(lastViewW * currentShiftXFrac),
        -Math.round(lastViewH * currentShiftYFrac),
        lastViewW,
        lastViewH,
      );
      camera.updateProjectionMatrix();
    }
    currentPitch += (targetPitch - currentPitch) * damp;
    currentRimDof += (targetRimDof - currentRimDof) * damp;
    ballRoot.rotation.set(currentPitch * (1 - focusGlobal), 0, 0);

    // Pure Y-axis spin
    globeGroup.rotation.set(0, spinYaw, 0);
    globeGroup.updateMatrixWorld();

    // Solid core & central FRONTIER FOOTBALL wordmark cleanly recede during photo zoom
    const ballVis = 1.0 - focusGlobal * 0.88;
    coreMat.uniforms.uOpacity.value = ballVis;
    const wmVis = 1.0 - focusGlobal * 0.96;
    wordmarkMat.uniforms.uOpacity.value = wmVis;
    bloomMat.uniforms.uOpacity.value = 0.0;

    // Generous museum-framed focus print target, compensated for view offset so
    // the zoomed photograph always lands dead-center in the viewport
    const focusDist = isPortrait ? 5.6 : 4.2;
    const focusWorldZ = currentCamZ - focusDist;
    const visH = 2 * focusDist * tanHalfFov;
    const visW = visH * camera.aspect;
    const maxFocusW = visW * (isPortrait ? 0.9 : 0.62);
    const maxFocusH = visH * (isPortrait ? 0.54 : 0.62);
    const focusCenterX = -visW * currentShiftXFrac;
    const focusCenterY = visH * (currentShiftYFrac + (isPortrait ? 0.03 : 0.02));

    const bs = ballRoot.scale.x;

    for (let i = 0; i < tiles.length; i++) {
      const tile = tiles[i];
      const isFocused = activeTileIndex === i;
      const isHovered = hoveredTileIndex === i && activeTileIndex === null;

      tile.hoverAmount += ((isHovered ? 1 : 0) - tile.hoverAmount) * hoverDamp;
      tile.focusAmount += ((isFocused ? 1 : 0) - tile.focusAmount) * damp;

      worldCenter.copy(tile.centerLocal).applyMatrix4(globeGroup.matrixWorld);
      const maxZ = BALL_R * bs;
      const depthNorm = THREE.MathUtils.clamp((worldCenter.z + maxZ) / (2 * maxZ), 0, 1);

      if (tile.focusAmount > 0.001) {
        const t = tile.focusAmount * tile.focusAmount * (3 - 2 * tile.focusAmount);
        const imgAspect = itemAspects.get(tile.itemIndex) ?? 1.5;
        let fw = maxFocusW;
        let fh = fw / imgAspect;
        if (fh > maxFocusH) {
          fh = maxFocusH;
          fw = fh * imgAspect;
        }

        tile.mat.depthTest = false;
        tile.mat.side = THREE.DoubleSide;
        tile.mat.uniforms.uFocus.value = t;
        tile.mat.uniforms.uPop.value = tile.hoverAmount * 0.1 * (1 - t);
        tile.mat.uniforms.uExpand.value = 1.0;
        tile.mat.uniforms.uFocusSize.value.set(fw, fh);
        tile.mat.uniforms.uFocusPos.value.set(focusCenterX, focusCenterY, focusWorldZ);
        tile.mat.uniforms.uRimDof.value = currentRimDof;
        tile.mat.uniforms.uBrightness.value = THREE.MathUtils.lerp(0.86 + 0.14 * depthNorm, 1.0, t);
        tile.mat.uniforms.uOpacity.value = 1.0;
        tile.mat.uniforms.uHover.value = tile.hoverAmount * (1 - t);
        tile.mesh.renderOrder = 60;
      } else {
        const hoverRecede = hoveredTileIndex !== null && hoveredTileIndex !== i ? 0.8 : 1.0;
        const focusRecede = 1.0 - focusGlobal * 0.88;

        tile.mat.depthTest = true;
        tile.mat.side = THREE.FrontSide;
        tile.mat.uniforms.uFocus.value = 0.0;
        tile.mat.uniforms.uPop.value = tile.hoverAmount * 0.1;
        tile.mat.uniforms.uExpand.value = 1.0 + focusGlobal * 0.16;
        tile.mat.uniforms.uBrightness.value =
          (0.98 + tile.hoverAmount * 0.14) * hoverRecede * (1.0 - focusGlobal * 0.45);
        tile.mat.uniforms.uOpacity.value = 0.99 * focusRecede;
        tile.mat.uniforms.uHover.value = tile.hoverAmount;
        tile.mat.uniforms.uRimDof.value = currentRimDof;
        tile.mesh.renderOrder = 10 + Math.round(depthNorm * 12);
      }
    }

    renderer.render(scene, camera);
    if (!readyFired) {
      readyFired = true;
      options.onReady?.();
    }
  };

  raf = requestAnimationFrame(tick);

  const dispose = () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    renderer.domElement.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
    itemTextures.forEach((t) => t.dispose());
    tiles.forEach((t) => {
      t.geo.dispose();
      t.mat.dispose();
    });
    coreGeo.dispose();
    coreMat.dispose();
    wordmarkGeo.dispose();
    wordmarkMat.dispose();
    wordmarkTex.dispose();
    bloomGeo.dispose();
    bloomMat.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };

  const setVariant = (next: HeroSphereVariant) => {
    if (next === currentVariant) return;
    currentVariant = next;
    computeFraming(false);
  };

  return {
    focus: focusByItem,
    setVariant,
    dispose,
  };
}

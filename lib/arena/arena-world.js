/* The connected arena around the accepted hero (PRD-arena-site.md, sections 3
   and 12): goals and nets, corner flags, floodlight towers, a stand with a
   players' tunnel underneath, LED boards, a scoreboard, a curved photo
   concourse behind the east goal, a trophy plinth and the entrance gate.

   Everything here is hidden while the hero is untouched (lights = 0) and
   comes up out of the fog when the floodlights switch on at kickoff. Signage
   uses only real Frontier names; photographs are Frontier's own, loaded lazily
   after the first frame so they never delay the opening.

   Axes match lib/arena-path.ts: pitch lines 40 x 24, long axis x. */


/** Competition names exactly as the site prints them (components/acts/Competitions.tsx). */
export const SIGNAGE = ["FRONTIER FOOTBALL", "4 x 4 SERIES", "GROUND ZERO", "TURF WARS", "WATCH PARTIES", "DIVISION 0", "SUNDAY SOCIALS"];

/** Default real photographs for each photo surface. Pages swap them so a page
 *  never shows the same photo twice (photo rule: no repeats on a page). */
export const SCENERY = {
  tunnel: [],
  concourse: [],
  tifo: null,
  logos: [],
};

const GOAL_W = 3, GOAL_H = 2, GOAL_D = 1.2;

/** Resolve the Akira face that next/font loaded, for canvas signage. */
async function displayFont() {
  const family = (getComputedStyle(document.body).getPropertyValue("--font-display").trim() || getComputedStyle(document.body).getPropertyValue("--font-bricolage").trim()) || "sans-serif"; // Next site: Tailwind inlines --font-display, the font var is --font-bricolage
  try { await document.fonts.load(`700 64px ${family}`, "FRONTIER"); } catch { /* falls back to the next face */ }
  return family;
}

/**
 * @param {typeof import("three")} THREE
 * @param {{ phone: boolean, aniso: number, scenery?: Partial<typeof SCENERY> }} options
 */
export async function buildWorld(THREE, { phone, aniso, scenery = {} }) {
  const photos = { ...SCENERY, ...scenery };
  const font = await displayFont();
  const world = new THREE.Group();
  world.visible = false;
  const textures = [];
  const canvasTexture = (canvas) => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = aniso;
    textures.push(t);
    return t;
  };
  const box = (w, h, d, material, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    m.position.set(x, y, z);
    world.add(m);
    return m;
  };
  const concrete = new THREE.MeshStandardMaterial({ color: 0x2c2c2e, roughness: 0.92 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1b1b1d, roughness: 0.6, metalness: 0.5 });
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f2ea, roughness: 0.35, emissive: 0xffffff, emissiveIntensity: 0.08 });
  /** Emissive surfaces: their brightness follows the floodlights. */
  const glowing = [];
  const glow = (map, base = 1) => {
    const m = new THREE.MeshBasicMaterial({ map, color: 0x000000, toneMapped: false, transparent: false });
    glowing.push({ m, base });
    return m;
  };

  // --- Goals with nets (futsal 3 x 2 m), mouths facing the centre spot.
  const netCanvas = document.createElement("canvas"); netCanvas.width = netCanvas.height = 128;
  const ng = netCanvas.getContext("2d");
  ng.strokeStyle = "#fff"; ng.lineWidth = 5;
  ng.beginPath(); ng.moveTo(0, 64); ng.lineTo(64, 0); ng.lineTo(128, 64); ng.lineTo(64, 128); ng.closePath(); ng.stroke();
  const netTex = canvasTexture(netCanvas);
  netTex.wrapS = netTex.wrapT = THREE.RepeatWrapping;
  const netMat = (rx, ry) => {
    const map = netTex.clone(); map.repeat.set(rx, ry); map.needsUpdate = true; textures.push(map);
    return new THREE.MeshBasicMaterial({ color: 0xe8e6dc, alphaMap: map, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false });
  };
  const post = new THREE.CylinderGeometry(0.06, 0.06, GOAL_H, 12);
  const bar = new THREE.CylinderGeometry(0.06, 0.06, GOAL_W + 0.12, 12);
  for (const side of [-1, 1]) {
    const goal = new THREE.Group();
    for (const z of [-GOAL_W / 2, GOAL_W / 2]) {
      const p = new THREE.Mesh(post, white); p.position.set(0, GOAL_H / 2, z); p.castShadow = true; goal.add(p);
    }
    const cross = new THREE.Mesh(bar, white); cross.rotation.x = Math.PI / 2; cross.position.set(0, GOAL_H, 0); goal.add(cross);
    // Net: a sloped back, a roof and two sides; the back stanchions hold it out.
    const back = new THREE.Mesh(new THREE.PlaneGeometry(GOAL_W, Math.hypot(GOAL_H, GOAL_D * 0.4)), netMat(GOAL_W * 7, GOAL_H * 7));
    back.position.set(GOAL_D * 0.8, GOAL_H / 2, 0); back.rotation.set(0, Math.PI / 2, 0); back.rotateX(-Math.atan2(GOAL_D * 0.4, GOAL_H));
    const roof = new THREE.Mesh(new THREE.PlaneGeometry(GOAL_D * 0.6, GOAL_W), netMat(GOAL_D * 4, GOAL_W * 7));
    roof.rotation.x = -Math.PI / 2; roof.position.set(GOAL_D * 0.3, GOAL_H, 0);
    goal.add(back, roof);
    for (const z of [-GOAL_W / 2, GOAL_W / 2]) {
      const shape = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(GOAL_D, 0), new THREE.Vector2(GOAL_D * 0.6, GOAL_H), new THREE.Vector2(0, GOAL_H)]);
      const sideNet = new THREE.Mesh(new THREE.ShapeGeometry(shape), netMat(1, 1));
      sideNet.material.alphaMap.repeat.set(0.4 * 7, 0.5 * 7);
      sideNet.position.z = z; goal.add(sideNet);
    }
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, GOAL_W, 8), white); base.rotation.x = Math.PI / 2; base.position.set(GOAL_D, 0.03, 0); goal.add(base);
    goal.position.set(side * 20, 0, 0);
    if (side < 0) goal.rotation.y = Math.PI;
    world.add(goal);
  }

  // --- Corner flags in Frontier yellow.
  const flagMat = new THREE.MeshStandardMaterial({ color: 0xffea00, emissive: 0xffea00, emissiveIntensity: 0.1, side: THREE.DoubleSide });
  for (const x of [-20, 20]) for (const z of [-12, 12]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.5, 8), white); pole.position.set(x, 0.75, z); world.add(pole);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.3), flagMat); flag.position.set(x + 0.21 * -Math.sign(x), 1.35, z); world.add(flag);
  }

  // --- LED boards. A board is a dark box with a scrolling, emissive face.
  const LED_H = 0.9;
  const ledCanvas = (words, w = phone ? 2048 : 4096, h = phone ? 64 : 128, colours = ["#d9d6cc"]) => {
    // One quiet off-white: the arena is a backdrop, so yellow stays with the page UI.
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const g = c.getContext("2d");
    g.fillStyle = "#050505"; g.fillRect(0, 0, w, h);
    g.font = `700 ${Math.round(h * 0.5)}px ${font}`; g.textBaseline = "middle";
    let x = h * 0.6, i = 0;
    while (x < w) {
      const word = words[i % words.length];
      g.fillStyle = colours[i % colours.length];
      g.fillText(word, x, h * 0.54);
      x += g.measureText(word).width + h * 0.6;
      g.fillStyle = "#3a3a38"; g.fillRect(x, h * 0.46, h * 0.08, h * 0.08);
      x += h * 0.76; i++;
    }
    // LED pixel pitch: dark rows read as a real board up close.
    g.fillStyle = "rgba(0,0,0,0.35)";
    for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
    return c;
  };
  const scrolling = [];
  const board = (length, x, z, rotY, canvas, speed) => {
    const tex = canvasTexture(canvas); tex.wrapS = THREE.RepeatWrapping;
    tex.repeat.x = length / 40;
    const face = glow(tex, 0.34);
    const m = new THREE.Mesh(new THREE.BoxGeometry(length, LED_H, 0.12), [darkMetal, darkMetal, darkMetal, darkMetal, face, darkMetal]);
    m.position.set(x, LED_H / 2, z); m.rotation.y = rotY; world.add(m);
    if (speed) scrolling.push({ tex, speed });
    return m;
  };
  const words = SIGNAGE;
  board(40, 0, -13.6, 0, ledCanvas(words), 0.018);
  board(16, -23, 0, Math.PI / 2, ledCanvas(["FRONTIER FOOTBALL"], phone ? 1024 : 2048), 0.02);
  board(16, 23, 0, -Math.PI / 2, ledCanvas(["FRONTIER FOOTBALL"], phone ? 1024 : 2048), 0.02);
  // Near touchline: partner logos on white tiles between Frontier panels.
  const nearCanvas = document.createElement("canvas"); nearCanvas.width = phone ? 2048 : 4096; nearCanvas.height = phone ? 64 : 128;
  const nearTex = canvasTexture(nearCanvas); nearTex.wrapS = THREE.RepeatWrapping;
  const nearFace = glow(nearTex, 0.4);
  const near = new THREE.Mesh(new THREE.BoxGeometry(40, LED_H, 0.12), [darkMetal, darkMetal, darkMetal, darkMetal, darkMetal, nearFace]);
  near.position.set(0, LED_H / 2, 14.6); world.add(near);
  scrolling.push({ tex: nearTex, speed: -0.012 });
  const drawNear = (logos) => {
    const c = nearCanvas, g = c.getContext("2d"), h = c.height;
    g.fillStyle = "#050505"; g.fillRect(0, 0, c.width, h);
    g.font = `700 ${Math.round(h * 0.46)}px ${font}`; g.textBaseline = "middle";
    let x = h * 0.4, i = 0;
    const tile = h * 3.2;
    while (x < c.width) {
      const logo = logos.length ? logos[i % logos.length] : null;
      if (logo && i % 2) {
        g.fillStyle = "#f4f2ea"; g.fillRect(x, h * 0.1, tile, h * 0.8);
        const s = Math.min((tile * 0.8) / logo.width, (h * 0.62) / logo.height);
        g.drawImage(logo, x + (tile - logo.width * s) / 2, (h - logo.height * s) / 2, logo.width * s, logo.height * s);
        x += tile + h * 0.4;
      } else {
        g.fillStyle = "#d9d6cc"; g.fillText("FRONTIER FOOTBALL", x, h * 0.54);
        x += g.measureText("FRONTIER FOOTBALL").width + h * 0.6;
      }
      i++;
    }
    g.fillStyle = "rgba(0,0,0,0.3)";
    for (let y = 0; y < h; y += 4) g.fillRect(0, y, c.width, 1);
    nearTex.needsUpdate = true;
  };
  drawNear([]);

  // --- The main stand behind the far touchline: a pitch wall with the tunnel
  // mouth, ten raked rows of seats, a roof with a light strip and a scoreboard.
  const TUNNEL_X = -10, TUNNEL_W = 3.2, TUNNEL_H = 2.9, WALL_Z = -15, WALL_H = 3.2;
  const wallCanvas = ledCanvas(["FRONTIER FOOTBALL"], phone ? 2048 : 4096, phone ? 128 : 256, ["#6d6b66"]);
  const wallTex = canvasTexture(wallCanvas); wallTex.wrapS = THREE.RepeatWrapping;
  const wallFace = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.8, emissive: 0xffffff, emissiveMap: wallTex, emissiveIntensity: 0 });
  glowing.push({ m: wallFace, base: 0.08, emissive: true });
  const L = TUNNEL_X - TUNNEL_W / 2 + 26, R = 26 - (TUNNEL_X + TUNNEL_W / 2);
  const wallLeft = box(L, WALL_H, 0.4, [concrete, concrete, concrete, concrete, wallFace, concrete], -26 + L / 2, WALL_H / 2, WALL_Z);
  wallTex.repeat.x = 1;
  const rightTex = wallTex.clone(); rightTex.needsUpdate = true; rightTex.repeat.x = R / L; textures.push(rightTex);
  const rightFace = wallFace.clone(); rightFace.map = rightTex; rightFace.emissiveMap = rightTex; glowing.push({ m: rightFace, base: 0.08, emissive: true });
  box(R, WALL_H, 0.4, [concrete, concrete, concrete, concrete, rightFace, concrete], 26 - R / 2, WALL_H / 2, WALL_Z);
  box(TUNNEL_W, WALL_H - TUNNEL_H, 0.4, concrete, TUNNEL_X, TUNNEL_H + (WALL_H - TUNNEL_H) / 2, WALL_Z);
  void wallLeft;

  // Seats: yellow and black blocks, in rows, painted once onto the risers.
  const seatCanvas = document.createElement("canvas"); seatCanvas.width = 1024; seatCanvas.height = 32;
  const sg = seatCanvas.getContext("2d");
  sg.fillStyle = "#121212"; sg.fillRect(0, 0, 1024, 32);
  for (let i = 0; i < 64; i++) {
    sg.fillStyle = Math.floor(i / 8) % 3 === 1 ? "#303030" : "#222222";
    sg.fillRect(i * 16 + 2, 4, 12, 24);
  }
  const seatTex = canvasTexture(seatCanvas); seatTex.wrapS = THREE.RepeatWrapping; seatTex.repeat.x = 52 / 16;
  const seatMat = new THREE.MeshStandardMaterial({ map: seatTex, roughness: 0.7 });
  const ROWS = 10, RISE = 0.55, DEPTH = 0.95;
  for (let r = 0; r < ROWS; r++) {
    const y0 = WALL_H + r * RISE, z0 = WALL_Z - 0.2 - r * DEPTH;
    box(52, RISE, DEPTH, [concrete, concrete, concrete, concrete, seatMat, concrete], 0, y0 + RISE / 2, z0 - DEPTH / 2);
  }
  // The underside of the rake, so low shots never see through the stand.
  box(52, WALL_H + ROWS * RISE, 0.4, concrete, 0, (WALL_H + ROWS * RISE) / 2, WALL_Z - 0.2 - ROWS * DEPTH - 0.2);
  const ROOF_Y = WALL_H + ROWS * RISE + 3.2;
  box(54, 0.35, 12.5, darkMetal, 0, ROOF_Y, WALL_Z - 5.4);
  const roofStrip = glow(null, 1); roofStrip.color.set(0);
  const strip = box(52, 0.12, 0.3, roofStrip, 0, ROOF_Y - 0.25, WALL_Z + 0.6);
  void strip;
  for (const x of [-24, -8, 8, 24]) box(0.35, ROOF_Y, 0.35, darkMetal, x, ROOF_Y / 2, WALL_Z - 0.4 - ROWS * DEPTH - 0.6);

  // Scoreboard on the roof edge: real names only, no invented scores.
  const scoreCanvas = document.createElement("canvas"); scoreCanvas.width = 1024; scoreCanvas.height = 440;
  {
    const g = scoreCanvas.getContext("2d");
    g.fillStyle = "#060606"; g.fillRect(0, 0, 1024, 440);
    g.strokeStyle = "#3a3a38"; g.lineWidth = 6; g.strokeRect(14, 14, 996, 412);
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillStyle = "#ffea00"; g.font = `700 92px ${font}`; g.fillText("FRONTIER", 512, 140);
    g.fillStyle = "#ffffff"; g.font = `700 92px ${font}`; g.fillText("FOOTBALL", 512, 250);
    g.fillStyle = "#8a8780"; g.font = `700 40px ${font}`; g.fillText("MATCHDAY", 512, 355);
    g.fillStyle = "rgba(0,0,0,0.35)"; for (let y = 0; y < 440; y += 5) g.fillRect(0, y, 1024, 2);
  }
  const scoreFace = glow(canvasTexture(scoreCanvas), 0.55);
  const scoreboard = box(7.2, 3.1, 0.4, [darkMetal, darkMetal, darkMetal, darkMetal, scoreFace, darkMetal], 6, ROOF_Y + 1.9, WALL_Z - 1.2);
  box(0.25, 1.6, 0.25, darkMetal, 4, ROOF_Y + 0.6, WALL_Z - 1.2);
  box(0.25, 1.6, 0.25, darkMetal, 8, ROOF_Y + 0.6, WALL_Z - 1.2);
  void scoreboard;

  // --- Players' tunnel: a lit corridor under the stand, Frontier photographs on its walls.
  const tunnel = new THREE.Group();
  // Ends just inside the stand's back wall.
  const TUN_LEN = 9.2, TUN_Z0 = WALL_Z - 0.2;
  const tunnelWall = new THREE.MeshStandardMaterial({ color: 0x1c1c1e, roughness: 0.85 });
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x101010, roughness: 0.5, metalness: 0.2 });
  const addPlane = (w, h, mat, x, y, z, rx, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); tunnel.add(m); return m; };
  addPlane(TUNNEL_W, TUN_LEN, floorMat, TUNNEL_X, 0.006, TUN_Z0 - TUN_LEN / 2, -Math.PI / 2, 0);
  addPlane(TUNNEL_W, TUN_LEN, tunnelWall, TUNNEL_X, TUNNEL_H, TUN_Z0 - TUN_LEN / 2, Math.PI / 2, 0);
  addPlane(TUN_LEN, TUNNEL_H, tunnelWall, TUNNEL_X - TUNNEL_W / 2, TUNNEL_H / 2, TUN_Z0 - TUN_LEN / 2, 0, Math.PI / 2);
  addPlane(TUN_LEN, TUNNEL_H, tunnelWall, TUNNEL_X + TUNNEL_W / 2, TUNNEL_H / 2, TUN_Z0 - TUN_LEN / 2, 0, -Math.PI / 2);
  // End wall: the club wordmark lit at the far end of the walk.
  const endCanvas = document.createElement("canvas"); endCanvas.width = 512; endCanvas.height = 456;
  {
    const g = endCanvas.getContext("2d"); g.fillStyle = "#0b0b0b"; g.fillRect(0, 0, 512, 456);
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffea00";
    g.font = `700 64px ${font}`; g.fillText("FRONTIER", 256, 200); g.fillStyle = "#fff"; g.font = `700 40px ${font}`; g.fillText("FOOTBALL", 256, 270);
  }
  const endWall = new THREE.Mesh(new THREE.PlaneGeometry(TUNNEL_W, TUNNEL_H), glow(canvasTexture(endCanvas), 0.7));
  endWall.position.set(TUNNEL_X, TUNNEL_H / 2, TUN_Z0 - TUN_LEN); tunnel.add(endWall);
  const stripMat = glow(null, 1.2);
  for (let i = 0; i < 4; i++) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 1.6), stripMat);
    s.rotation.x = Math.PI / 2; s.position.set(TUNNEL_X, TUNNEL_H - 0.01, TUN_Z0 - 1.2 - i * 2.2); tunnel.add(s);
  }
  const tunnelLight = new THREE.PointLight(0xfff2d8, 0, 16, 1.2); tunnelLight.position.set(TUNNEL_X, 2.4, TUN_Z0 - 2.5);
  const tunnelLight2 = new THREE.PointLight(0xfff2d8, 0, 16, 1.2); tunnelLight2.position.set(TUNNEL_X, 2.4, TUN_Z0 - 7);
  world.add(tunnel);

  /** Photo slots, filled after the first frame. */
  const slots = [];
  const photoSlot = (group, src, w, h, x, y, z, ry, rx = 0, frame = true) => {
    const holder = new THREE.Group();
    holder.position.set(x, y, z); holder.rotation.set(0, ry, 0); holder.rotateX(rx);
    if (frame) {
      const back = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.14, h + 0.14), new THREE.MeshBasicMaterial({ color: 0x0a0a0a }));
      back.position.z = -0.01; holder.add(back);
    }
    const mat = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    holder.add(mesh);
    group.add(holder);
    slots.push({ src, mesh, mat, w, h });
    glowing.push({ m: mat, base: 0.92 });
  };
  // Three photographs a side, eye height, along the tunnel walls.
  photos.tunnel.slice(0, 6).forEach((src, i) => {
    const left = i % 2 === 0, k = Math.floor(i / 2);
    photoSlot(tunnel, src, 2.4, 1.6, TUNNEL_X + (left ? -1 : 1) * (TUNNEL_W / 2 - 0.02), 1.65, TUN_Z0 - 2 - k * 3, left ? Math.PI / 2 : -Math.PI / 2);
  });

  // --- Photo concourse: a curved wall behind the east goal, centre (20, 0, 0).
  const CONC_R = 10, CONC_N = Math.min(7, photos.concourse.length);
  const concourse = new THREE.Group();
  const span = 1.9; // radians across the wall
  const wallGeo = new THREE.CylinderGeometry(CONC_R + 0.3, CONC_R + 0.3, 5.4, 64, 1, true, Math.PI / 2 - span / 2 - 0.12, span + 0.24);
  const concWall = new THREE.Mesh(wallGeo, new THREE.MeshStandardMaterial({ color: 0x161618, roughness: 0.9, side: THREE.BackSide }));
  concWall.position.set(20, 2.7, 0); concourse.add(concWall);
  const rail = new THREE.Mesh(new THREE.TorusGeometry(CONC_R + 0.1, 0.035, 6, 96, span + 0.2), glow(null, 0.35));
  rail.rotation.set(Math.PI / 2, 0, -span / 2 - 0.1); rail.position.set(20, 0.9, 0);
  rail.material.color.set(0); concourse.add(rail);
  const railY = new THREE.Mesh(rail.geometry, rail.material); railY.rotation.copy(rail.rotation); railY.position.set(20, 4.5, 0); concourse.add(railY);
  for (let i = 0; i < CONC_N; i++) {
    const a = -span / 2 + (span * (i + 0.5)) / CONC_N;
    const x = 20 + CONC_R * Math.cos(a), z = CONC_R * Math.sin(a);
    photoSlot(concourse, photos.concourse[i], 2.25, 1.5, x, 2.7, z, Math.atan2(-Math.cos(a), -Math.sin(a)));
  }
  world.add(concourse);

  // --- Tifo: a real community photograph hung over the stand's rake.
  const rake = Math.atan2(RISE, DEPTH);
  if (photos.tifo) photoSlot(world, photos.tifo, 9, 6, 8.5, 5.55, -18.1, 0, -(Math.PI / 2 - rake), false);

  // --- Floodlight towers: four masts with lamp banks aimed at the centre.
  const lampCanvas = document.createElement("canvas"); lampCanvas.width = 256; lampCanvas.height = 128;
  {
    const g = lampCanvas.getContext("2d"); g.fillStyle = "#111"; g.fillRect(0, 0, 256, 128);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
      const gr = g.createRadialGradient(16 + c * 32, 16 + r * 32, 1, 16 + c * 32, 16 + r * 32, 14);
      gr.addColorStop(0, "#fff"); gr.addColorStop(0.5, "#fff6d8"); gr.addColorStop(1, "#222");
      g.fillStyle = gr; g.fillRect(c * 32 + 2, r * 32 + 2, 28, 28);
    }
  }
  const lampFace = glow(canvasTexture(lampCanvas), 1.4);
  const towers = [[-27, -19], [27, -19], [-27, 19], [27, 19]];
  for (const [x, z] of towers) {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.4, 22, 10), darkMetal); mast.position.set(x, 11, z); world.add(mast);
    const head = new THREE.Mesh(new THREE.BoxGeometry(5, 2.6, 0.35), [darkMetal, darkMetal, darkMetal, darkMetal, lampFace, darkMetal]);
    head.position.set(x * 0.97, 22.4, z * 0.97); head.lookAt(0, 0, 0); world.add(head);
  }
  const floodA = new THREE.DirectionalLight(0xfff4e0, 0); floodA.position.set(-27, 22, 19);
  const floodB = new THREE.DirectionalLight(0xfff4e0, 0); floodB.position.set(27, 22, -19);
  const hemi = new THREE.HemisphereLight(0x8d95a8, 0x0f1a10, 0);
  // The lights live outside the hidden world group, at zero for the hero. A
  // light count that changed at kickoff recompiled every shader at once.
  const rig = new THREE.Group();
  rig.add(floodA, floodB, hemi, tunnelLight, tunnelLight2);

  // --- Trophy plinth beside the east goal (the 4 x 4 Series honours spot).
  const plinth = box(1.4, 1.1, 1.4, darkMetal, 16.2, 0.55, 13.2);
  void plinth;
  const plinthTop = glow(null, 0.9);
  box(1.5, 0.06, 1.5, plinthTop, 16.2, 1.12, 13.2);
  // A generic cup on top, in the corner-flag material so it adds no shader.
  const cupProfile = [[0.22, 0], [0.22, 0.06], [0.06, 0.1], [0.05, 0.42], [0.12, 0.5], [0.3, 0.78], [0.33, 1.05], [0.3, 1.06]].map(([x, y]) => new THREE.Vector2(x, y));
  const cup = new THREE.Mesh(new THREE.LatheGeometry(cupProfile, 28), flagMat);
  cup.position.set(16.2, 1.15, 13.2);
  world.add(cup);

  // --- Entrance gate beyond the west end: two walls, pillars and a lit sign.
  const gateZ = 3.2;
  box(0.6, 5, 16, concrete, -34, 2.5, gateZ + 8);
  box(0.6, 5, 16, concrete, -34, 2.5, -gateZ - 8);
  box(0.9, 6.2, 0.9, darkMetal, -34, 3.1, gateZ);
  box(0.9, 6.2, 0.9, darkMetal, -34, 3.1, -gateZ);
  const gateCanvas = document.createElement("canvas"); gateCanvas.width = 1024; gateCanvas.height = 160;
  {
    const g = gateCanvas.getContext("2d"); g.fillStyle = "#070707"; g.fillRect(0, 0, 1024, 160);
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffea00"; g.font = `700 76px ${font}`; g.fillText("FRONTIER FOOTBALL", 512, 84);
  }
  const gateFace = glow(canvasTexture(gateCanvas), 0.6);
  box(7.4, 1.15, 0.5, [darkMetal, darkMetal, darkMetal, darkMetal, gateFace, gateFace], -34.1, 5.6, 0).rotation.y = -Math.PI / 2;
  // Turnstile posts under the sign.
  for (const z of [-1.8, -0.6, 0.6, 1.8]) box(0.25, 1, 0.25, white, -34, 0.5, z);

  /** Load photographs and logos, nearest surfaces first. Failures leave a dark frame. */
  /** @param {(tex: any) => void} [upload] sends each texture to the GPU as it arrives, so none waits for kickoff */
  async function load(signal, logos = photos.logos, upload = () => {}) {
    const loader = new THREE.TextureLoader();
    // The smallest recorded copy big enough for the frame; never a guessed file name.
    const sized = (src) => src;
    for (const slot of slots) {
      if (signal.aborted) return;
      let tex;
      try { tex = await loader.loadAsync(sized(slot.src)); } catch { continue; }
      if (signal.aborted) { tex.dispose(); return; }
      tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = aniso;
      // Cover-fit: crop the photo to the frame's shape without stretching it.
      const img = tex.image, frame = slot.w / slot.h, ratio = img.width / img.height;
      if (ratio > frame) { tex.repeat.set(frame / ratio, 1); tex.offset.set((1 - frame / ratio) / 2, 0); }
      else { tex.repeat.set(1, ratio / frame); tex.offset.set(0, (1 - ratio / frame) / 2); }
      slot.mat.map = tex; slot.mat.needsUpdate = true; textures.push(tex); upload(tex);
      // One photo per frame or two: decoding and uploading them back to back would stutter the hero.
      await new Promise((r) => setTimeout(r, 50));
    }
    if (!logos.length) return;
    const images = (await Promise.all(logos.map((src) => new Promise((resolve) => {
      const img = new Image(); img.onload = () => resolve(img); img.onerror = () => resolve(null); img.src = src;
    })))).filter(Boolean);
    if (!signal.aborted && images.length) drawNear(images);
  }

  let lastLights = -1;
  /** @param {number} lights 0 (hero, dark) to 1 (matchday) @param {number} dt seconds, 0 when still */
  function update(lights, dt) {
    world.visible = lights > 0.001;
    for (const { tex, speed } of scrolling) tex.offset.x = (tex.offset.x + dt * speed * 0.35) % 1; // slow drift, never a ticker
    if (lights === lastLights) return;
    lastLights = lights;
    for (const { m, base, emissive } of glowing) {
      if (emissive) m.emissiveIntensity = base * lights;
      else m.color.setScalar(base * lights);
    }
    floodA.intensity = floodB.intensity = 1.5 * lights;
    hemi.intensity = 0.55 * lights;
    tunnelLight.intensity = tunnelLight2.intensity = 9 * lights;
  }

  return { group: world, lights: rig, load, update, textures };
}

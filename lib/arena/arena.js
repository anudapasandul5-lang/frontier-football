import { buildBall, spinAngle } from "./ball";
import { STOPS, ballAt, cameraAt } from "./arena-path";
import { buildWorld } from "./arena-world";

/** Mount the arena: the accepted hero at Home's first stop, and the whole
 * connected stadium (lib/arena-world.js) that the camera travels through.
 * @param {HTMLElement} host
 * @param {AbortSignal} signal
 * @param {(ready: boolean) => void} onReady
 * @param {{ location?: import("./arena-path").Location, scenery?: object, logos?: string[] }} [options]
 */
export async function mountArena(host, signal, onReady, options = {}) {
  const location = options.location ?? "home";
  const stops = STOPS[location];
  const [THREE, { Reflector }, { RoomEnvironment }, { EffectComposer }, { RenderPass }, { OutputPass }, { ShaderPass }] = await Promise.all([
    import("three"),
    import("three/addons/objects/Reflector.js"),
    import("three/addons/environments/RoomEnvironment.js"),
    import("three/addons/postprocessing/EffectComposer.js"),
    import("three/addons/postprocessing/RenderPass.js"),
    import("three/addons/postprocessing/OutputPass.js"),
    import("three/addons/postprocessing/ShaderPass.js"),
  ]);
  if (signal.aborted) return;
  // Fetch the stadium alongside the ball's maps, not after them.
  const terraceLoad = new THREE.TextureLoader().loadAsync("/brand/arena-stadium.webp");
  terraceLoad.catch(() => {}); // handled below; stops an unhandled rejection if the ball fails first
  const ball = await buildBall(THREE, host.clientWidth < 900 ? 64 : 96);
  let terraceMap;
  try {
    terraceMap = await terraceLoad;
  } catch (error) {
    ball.dispose();
    throw error;
  }
  if (signal.aborted) { ball.dispose(); terraceMap.dispose(); return; }
  // Check WebGL before creating the rest of the scene, retaining the poster if it fails.
  const phone = host.clientWidth < 900;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true }); }
  catch (error) { ball.dispose(); terraceMap.dispose(); throw error; }
  // Shader error checks can block while the GPU links programs; keep them in development.
  renderer.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
  renderer.setPixelRatio(Math.min(devicePixelRatio, phone ? 1.5 : 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  host.appendChild(renderer.domElement);
  host.dataset.quality = phone ? 'phone' : 'desktop';

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050505);
  scene.fog = new THREE.FogExp2(0x050505, 0.06);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  room.dispose();
  scene.environmentIntensity = 0.35;

  const camera = new THREE.PerspectiveCamera(28, 16 / 9, 0.1, 200);
  // Layer 1: the far lamps. The floor's mirror camera only sees layer 0, so they don't reflect as hard grids.
  camera.layers.enable(1);

  // --- Wet black floor: a mirror under a mostly opaque dark coat.
  const mirror = phone ? null : new Reflector(new THREE.PlaneGeometry(2000, 2000), { textureWidth: 1024, textureHeight: 1024, color: 0x444444 });
  if (mirror) {
  mirror.rotation.x = -Math.PI / 2;
  // The mirror clones the main camera (layers too); keep it on layer 0 so the far lamps never reflect.
  const getRc = mirror.getReflectionCamera.bind(mirror); mirror.getReflectionCamera = (c) => { const rc = getRc(c); rc.layers.set(0); return rc; };
  scene.add(mirror);
  }
  const sc = document.createElement('canvas'); sc.width = 512; sc.height = 8; const sg = sc.getContext('2d');
  for (let i = 0; i < 64; i++) { sg.fillStyle = i % 2 ? '#15140f' : '#070706'; sg.fillRect(i * 8, 0, 8, 8); }
  const stripes = new THREE.CanvasTexture(sc); stripes.colorSpace = THREE.SRGBColorSpace; stripes.anisotropy = 8;
  stripes.wrapS = THREE.RepeatWrapping;
  stripes.repeat.x = 2000 / 120;
  // 64 stripes over 120 units: about 1.9 units each, like a mown pitch.
  const coat = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000), new THREE.MeshStandardMaterial({ map: stripes, color: 0xffffff, roughness: 0.92, metalness: 0, transparent: true, opacity: phone ? 1 : 0.92 }));
  coat.rotation.x = -Math.PI / 2; coat.position.y = 0.002; coat.receiveShadow = true;
  // Draw the transparent turf first so it cannot overpaint the terrace fade.
  coat.renderOrder = -2;
  scene.add(coat);

  // --- Pitch lines, painted to a canvas (crisp at distance, blooms a little).
  const W = phone ? 2048 : 4096, H = Math.round(W * 0.6), cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'); const s = W / 44; // 44 x 26.4 units
  const X = (x) => W / 2 + x * s, Y = (z) => H / 2 + z * s;
  g.lineCap = 'round';
  const line = (a, w = 0.05) => { g.globalAlpha = a; g.strokeStyle = '#fff'; g.lineWidth = w * s; };
  line(0.5); g.strokeRect(X(-20), Y(-12), 40 * s, 24 * s);
  for (const d of [-1, 1]) { g.strokeRect(d < 0 ? X(-20) : X(14.5), Y(-6.5), 5.5 * s, 13 * s); g.strokeRect(d < 0 ? X(-20) : X(17.8), Y(-3), 2.2 * s, 6 * s);
    g.beginPath(); g.arc(X(d * 15.8), Y(0), 0.15 * s, 0, 7); g.fillStyle = '#fff'; g.fill(); }
  line(1, 0.065); g.beginPath(); g.moveTo(X(0), Y(-12)); g.lineTo(X(0), Y(12)); g.stroke();
  g.beginPath(); g.arc(X(0), Y(0), 3.2 * s, 0, 7); g.stroke();
  g.beginPath(); g.arc(X(0), Y(0), 0.2 * s, 0, 7); g.globalAlpha = 1; g.fill();
  // Lines fade out toward the far end so the far touchline doesn't draw a border under the stadium (owner, 2026-11-28).
  const farFade = g.createLinearGradient(0, Y(-12), 0, Y(-6));
  farFade.addColorStop(0, 'rgba(0,0,0,0)'); farFade.addColorStop(1, 'rgba(0,0,0,1)');
  g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; g.fillStyle = farFade; g.fillRect(0, 0, W, H); // whole canvas: destination-in clears anything left unfilled
  g.globalCompositeOperation = 'source-over';
  // floodlight dust grid

  const lines = new THREE.CanvasTexture(cv); lines.anisotropy = renderer.capabilities.getMaxAnisotropy(); lines.colorSpace = THREE.SRGBColorSpace;
  const pitch = new THREE.Mesh(new THREE.PlaneGeometry(44, 26.4), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffea00).multiplyScalar(0.7), alphaMap: lines, transparent: true, depthWrite: false }));
  pitch.rotation.x = -Math.PI / 2; pitch.position.y = 0.004;
  scene.add(pitch);
  const LINE_HERO = new THREE.Color(0xffea00).multiplyScalar(0.7), LINE_LIT = new THREE.Color(0xf2efe4).multiplyScalar(0.85);
  coat.material.emissive = new THREE.Color(0x0c2410);

  const world = await buildWorld(THREE, { phone, aniso: renderer.capabilities.getMaxAnisotropy(), scenery: options.scenery });
  scene.add(world.group, world.lights);

  // Reuse the site's four-part Ball; shell layers preserve yesterday's cut-out depth.
  scene.add(ball.group);
  for (const part of ball.parts) {
    for (const mesh of [...part.children]) {
      mesh.castShadow = true;
      mesh.material.metalness = 0.18;
      mesh.material.roughness = 0.49;
      mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ alphaMap: mesh.material.alphaMap, alphaTest: 0.5, depthPacking: THREE.RGBADepthPacking });
      const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x6b5d00, alphaMap: mesh.material.alphaMap, alphaTest: 0.5, alphaToCoverage: true, metalness: 0.2, roughness: 0.6 });
      for (let k = 1; k <= (phone ? 2 : 4); k++) {
        const wall = new THREE.Mesh(mesh.geometry, wallMaterial);
        wall.scale.setScalar(1 - k * 0.0112);
        part.add(wall);
      }
    }
  }

  // --- Light: one floodlight from above-front, a warm rim from behind.
  const flood = new THREE.SpotLight(0xfff1dd, 190, 40, 0.42, 0.75, 1.6);
  flood.position.set(-2.5, 12, 4); flood.target.position.set(0, 0, 0);
  flood.castShadow = true; flood.shadow.mapSize.set(phone ? 512 : 2048, phone ? 512 : 2048); flood.shadow.radius = 6; flood.shadow.bias = -0.0004;
  scene.add(flood, flood.target);
  const rim = new THREE.DirectionalLight(0xfff1d5, 0.8); rim.position.set(2, 6, -6); scene.add(rim);
  scene.add(new THREE.AmbientLight(0xffffff, 0.04));

  // Faint beam, so the light has a source.
  const beamGeo = new THREE.CylinderGeometry(0.25, 3.6, 13, 48, 1, true); beamGeo.translate(0, -6.5, 0);
  const beamMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { c: { value: new THREE.Color(0xfff1b0) } },
    vertexShader: 'varying float vy; varying vec3 vn; varying vec3 vv; void main(){ vy = position.y; vec4 mv = modelViewMatrix*vec4(position,1.); vn = normalize(normalMatrix*normal); vv = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 c; varying float vy; varying vec3 vn; varying vec3 vv; void main(){ float edge = pow(abs(dot(vn,vv)),2.); float fade = smoothstep(-13.,-2.,vy)*smoothstep(0.,-2.5,vy); gl_FragColor = vec4(c*edge*fade*0.05,1.); }' });
  const beam = new THREE.Mesh(beamGeo, beamMat); beam.position.copy(flood.position); beam.lookAt(0, 0, 0); beam.rotateX(-Math.PI / 2); scene.add(beam);

  const hc = document.createElement('canvas'); hc.width = hc.height = 128; const hg = hc.getContext('2d');
  const grad = hg.createRadialGradient(64, 64, 0, 64, 64, 64); grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(0.25, 'rgba(255,255,255,.25)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
  hg.fillStyle = grad; hg.fillRect(0, 0, 128, 128); const haloTex = new THREE.CanvasTexture(hc);
  // The stadium behind the ball (owner, 2026-11-28): an AI-generated night bowl with a
  // packed crowd, picked by the owner over code-built stands. Not a Frontier venue.
  // The edges and foot fade to black so it melts into the floor and the night.
  terraceMap.colorSpace = THREE.SRGBColorSpace;
  terraceMap.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const fadeCanvas = document.createElement('canvas');
  fadeCanvas.width = 256; fadeCanvas.height = 256;
  const fadeInk = fadeCanvas.getContext('2d');
  const fadeY = fadeInk.createLinearGradient(0, 0, 0, 256); // top of image is canvas top
  fadeY.addColorStop(0, '#000'); fadeY.addColorStop(0.12, '#fff'); fadeY.addColorStop(0.62, '#fff'); fadeY.addColorStop(0.9, '#000'); // fully gone by the floor line (row ~0.907), so the floor never cuts it fadeY.addColorStop(1, '#000');
  fadeInk.fillStyle = fadeY; fadeInk.fillRect(0, 0, 256, 256);
  const fadeX = fadeInk.createLinearGradient(0, 0, 256, 0);
  fadeX.addColorStop(0, '#000'); fadeX.addColorStop(0.1, '#fff'); fadeX.addColorStop(0.9, '#fff'); fadeX.addColorStop(1, '#000');
  fadeInk.globalCompositeOperation = 'multiply'; fadeInk.fillStyle = fadeX; fadeInk.fillRect(0, 0, 256, 256);
  const terraceFade = new THREE.CanvasTexture(fadeCanvas);
  // Close behind the far touchline (z -12) so the crowd meets the pitch with no black gap;
  // sized to look as big as before from the hero camera (z 13.5).
  const TW = 34, TH = TW / 1.5; // image is 3:2
  const TERRACE_OPACITY = phone ? 0.68 : 0.9; // dimmer on phones so the smaller ball still stands out (owner, 2026-11-28)
  const terrace = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH),
    new THREE.MeshBasicMaterial({
      map: terraceMap, alphaMap: terraceFade, transparent: true,
      opacity: TERRACE_OPACITY, depthWrite: false, fog: false, toneMapped: false,
    }));
  terrace.position.set(0, TH / 2 - 2.1, -16); // image row ~0.9 (the stand wall) sits on the floor
  terrace.layers.set(1); // the floor mirror only sees layer 0
  terrace.renderOrder = -1;
  scene.add(terrace);

  // A broad, low-intensity fill ties the far turf to the terrace lighting.
  const terraceFill = new THREE.PointLight(0xb4ad88, 38, 65, 1.4);
  terraceFill.position.set(0, 7, -20);
  scene.add(terraceFill);

  // Dim overlapping wisps let the light sweep play out behind the ball.
  const haze = [
    { x: -11, y: 1.35, z: -24, w: 27, h: 2.7, speed: 0.20, phase: 0.4 },
    { x: 9, y: 1.10, z: -27, w: 34, h: 2.0, speed: 0.15, phase: 2.2 },
    { x: 0, y: 2.45, z: -28, w: 24, h: 3.8, speed: 0.11, phase: 3.4 },
  ].map((wisp) => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: haloTex, color: 0xb0a99b, transparent: true, opacity: 0.12, depthWrite: false, fog: false,
    }));
    sprite.position.set(wisp.x, wisp.y, wisp.z);
    sprite.scale.set(wisp.w, wisp.h, 1);
    sprite.layers.set(1);
    scene.add(sprite);
    return { ...wisp, sprite };
  });

  // Dust in the beam.
  const N = phone ? 40 : 120, dp = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * 2.6; dp[i * 3] = Math.cos(a) * r; dp[i * 3 + 1] = Math.random() * 7; dp[i * 3 + 2] = Math.sin(a) * r; }
  const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xfff3c4, size: 0.018, transparent: true, opacity: 0.15, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(dust);

  // Impact rings on the floor: brand yellow and white only (brand kit: black, white, yellow; no glows).
  const PULSE = ['#ffea00', '#ffffff', '#ffea00', '#ffffff'].map((c) => new THREE.Color(c).multiplyScalar(0.8));
  const ringGeo = new THREE.RingGeometry(0.981, 1, 160); ringGeo.rotateX(-Math.PI / 2);
  const rings = PULSE.map((c) => { const r = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false })); r.position.y = 0.01; scene.add(r); return r; });

  // Desktop keeps film grain (no bloom: the brand kit bans glows); phones render directly.
  const composer = phone ? null : new EffectComposer(renderer);
  const grain = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform sampler2D tDiffuse; uniform float t; varying vec2 vUv; float r(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+t)*43758.5453); } void main(){ vec2 d=(vUv-.5)*.0006*length(vUv-.5)*2.; vec4 c=texture2D(tDiffuse,vUv); c.r=texture2D(tDiffuse,vUv+d).r; c.b=texture2D(tDiffuse,vUv-d).b; c.rgb += (r(vUv*1000.)-.5)*.012; gl_FragColor=c; }' });
  composer?.addPass(new RenderPass(scene, camera));
  composer?.addPass(new OutputPass());
  composer?.addPass(grain);

  const pointer = { x: 0, y: 0 }, target = { x: 0, y: 0 };
  const onMove = (e) => { const r = host.getBoundingClientRect(); target.x = (e.clientX - r.left) / r.width - 0.5; target.y = (e.clientY - r.top) / r.height - 0.5; };
  host.addEventListener('pointermove', onMove, { passive: true });
  const resize = () => { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); composer?.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  const BOB = 4; // seconds per ripple cycle
  const bobCycle = location === "home" ? 2.8 : BOB;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let elapsed = 0, last = performance.now(), paused = false, visible = true, lost = false;
  // Offstage: the page covers the whole scene (ArenaStage), so draw nothing.
  let offstage = false;
  let progress = 0, litAt = -1, rolling = false, loading = false;
  const lastBall = new THREE.Vector3(), axis = new THREE.Vector3(), roll = new THREE.Quaternion();
  // Home hand-off to Who We Are (lab, 2026-11-28): push dives the camera at the ball while the lens widens
  // and the stadium sinks into fog, so the world rushes past with real depth. The ball never spins (owner rule).
  const fx = { push: 0 };
  const aim = new THREE.Vector3();
  const onScreen = new THREE.Vector3();
  // The ball starts whole and floats in the hero; assembly is unused here.
  const assembling = false;
  const counter = document.querySelector('[data-loader-count]');
  const directions = [[-1, 1], [1, 1], [-1, -1], [1, -1]];
  let frameRequest = 0;
  const canAnimate = () => !paused && !still.matches && visible && !offstage && !document.hidden && !lost;
  const queueFrame = () => {
    if (!frameRequest && !offstage && !signal.aborted && !lost) frameRequest = requestAnimationFrame(frame);
  };
  const frame = (now) => {
    frameRequest = 0;
    // 30 fps: at 60 this scene made an Intel UHD laptop miss frames, so scrolling stuttered.
    // 30 ms, not 33, so a 60 Hz screen draws every second frame.
    if (canAnimate() && host.dataset.ready && now - last < 30) return queueFrame();
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    if (canAnimate()) elapsed += dt;
    // Home's reduced-motion still holds the poster's starting pose.
    const t = still.matches ? (location === "home" ? 0 : 1) : elapsed;
    const assembled = assembling && !still.matches ? Math.min(1, elapsed / 2.2) : 1;
    if (counter) counter.textContent = String(Math.round(assembled * 100)).padStart(3, '0');
    ball.parts.forEach((part, i) => {
      const a = Math.max(0, Math.min(1, assembled * 1.25 - i * 0.08));
      const apart = (1 - a * a * (3 - 2 * a)) * 2.4;
      part.position.set(directions[i][0] * apart, directions[i][1] * apart, 0);
    });
    pointer.x = still.matches ? 0 : pointer.x + (target.x - pointer.x) * 0.05;
    pointer.y = still.matches ? 0 : pointer.y + (target.y - pointer.y) * 0.05;
    const reduced = still.matches;
    const pose = cameraAt(stops, progress, camera.aspect, reduced);
    const state = ballAt(location, progress, reduced);
    // The home hero holds dead still and centred: no sway, no pointer tracking
    // (owner, 2026-11-27). Other locations keep their gentle sway.
    const sway = location === "home" ? 0 : 0.3;
    camera.position.set(pose.cam[0] + (Math.sin(t * 0.08) * 0.8 + pointer.x * 1.2) * sway, pose.cam[1] - pointer.y * 0.5 * sway, pose.cam[2]);
    camera.lookAt(pose.look[0], pose.look[1], pose.look[2]);
    if (camera.fov !== pose.fov) { camera.fov = pose.fov; camera.updateProjectionMatrix(); }
    const bob = Math.sin((t / bobCycle) * Math.PI * 2 - Math.PI / 2); // -1 at each low point
    ball.group.visible = !!state.ball;
    const [bx, by, bz] = state.ball ?? [0, -9, 0];
    ball.group.position.set(bx, by + bob * 0.22 * state.float, bz);
    ball.group.scale.setScalar(state.scale);
    if (fx.push) {
      // Look slides onto the ball as the camera closes in, so the ball ends dead centre.
      aim.set(pose.look[0], pose.look[1], pose.look[2]).lerp(ball.group.position, Math.max(0, fx.push));
      camera.position.lerp(ball.group.position, fx.push * 0.55); // stops while the whole ball is still on screen (owner, 2026-11-28: close-up letters looked broken)
      camera.lookAt(aim);
      camera.fov = pose.fov + 4 * Math.max(0, fx.push);
      camera.updateProjectionMatrix();
    }
    if (state.float > 0.5) {
      // Home: the ball only floats, it does not turn (owner, 2026-11-27).
      if (location === "home") ball.group.rotation.set(0, 0, 0);
      else ball.group.rotation.set(0.06 * Math.sin(t * 0.5) + pointer.y * 0.3, spinAngle(t) + 0.1 * Math.sin(t * 0.7) + pointer.x * 0.5, 0);
      rolling = false;
    } else {
      // Rolling on the turf: turn about the axis across the direction of travel.
      if (!rolling) { rolling = true; lastBall.copy(ball.group.position); }
      const dx = bx - lastBall.x, dz = bz - lastBall.z, d = Math.hypot(dx, dz);
      if (d > 1e-5) ball.group.quaternion.premultiply(roll.setFromAxisAngle(axis.set(dz / d, 0, -dx / d), d / state.scale));
      lastBall.set(bx, by, bz);
    }
    const ringsAt = state.float > 0.5;
    rings.forEach((r, i) => {
      r.position.x = bx; r.position.z = bz;
      if (!ringsAt) {
        // Kickoff: one big ring of each colour runs out across the pitch from the landing.
        r.visible = state.pulse > 0;
        if (!r.visible) return;
        const age = Math.max(0, 1 - state.pulse - i * 0.05);
        r.scale.setScalar(1 + age * 34);
        r.material.opacity = Math.max(0, state.pulse - i * 0.05) * 0.8;
        return;
      }
      const age = t % BOB - i * 0.11;
      r.visible = age >= 0 && age < 2.4;
      if (!r.visible) return;
      r.scale.setScalar(1.05 + age * 4.5);
      r.material.opacity = (1 - age / 2.4) ** 1.6 * 0.58;
    });
    // Floodlights: the hero stays exactly as accepted; kickoff lights the stadium.
    const lights = state.lights;
    if (lights !== litAt) {
      litAt = lights;
      host.dataset.lit = lights > 0.5 ? "true" : "false"; // CSS edge vignette (arena.css) waits for kickoff
      terrace.material.opacity = TERRACE_OPACITY * (1 - lights);
      terrace.visible = lights < 0.999;
      coat.material.emissiveIntensity = lights;
      pitch.material.color.copy(LINE_HERO).lerp(LINE_LIT, lights);
      flood.intensity = 190 + 120 * lights;
      flood.distance = 40 + 30 * lights;
      flood.angle = 0.42 + 0.5 * lights;
      beam.visible = lights < 0.5;
    }
    scene.fog.density = 0.06 + (0.02 - 0.06) * lights + 0.1 * Math.max(0, fx.push) ** 2; // enough to sink the far stadium, light enough to keep the near ball bright
    world.update(lights, canAnimate() ? dt : 0);
    const backgroundTime = still.matches ? 0 : t;
    const sweepX = Math.sin(backgroundTime * 0.23) * 17;
    for (const { sprite, x, speed, phase } of haze) {
      sprite.position.x = x + Math.sin(backgroundTime * speed + phase) * 5;
      const distance = (sprite.position.x - sweepX) / 12;
      sprite.material.opacity = 0.08 + 0.15 * Math.exp(-distance * distance);
    }
    if (canAnimate()) {
      const positions = dust.geometry.attributes.position;
      for (let i = 0; i < N; i++) positions.setY(i, (positions.getY(i) + dt * 0.15) % 7);
      positions.needsUpdate = true;
    }
    grain.uniforms.t.value = t % 10;
    if (!host.dataset.ready) prewarm(false);
    if (composer) composer.render();
    else renderer.render(scene, camera);
    if (!host.dataset.ready) { host.dataset.ready = 'true'; onReady(true); }
    // Photographs and logos stream in after the first frame, never before it.
    if (!loading) { loading = true; void world.load(signal, options.logos, (tex) => renderer.initTexture(tex)).then(prewarm).then(queueFrame, () => {}); }
    if (canAnimate()) queueFrame();
  };
  // Prewarm the visible hero first; compile the hidden stadium after its photos load.
  function prewarm(includeHiddenWorld = true) {
    const was = world.group.visible;
    if (includeHiddenWorld) world.group.visible = true;
    renderer.setRenderTarget(composer ? composer.readBuffer : null);
    try { renderer.compile(scene, camera); } finally {
      renderer.setRenderTarget(null);
      world.group.visible = was;
    }
    for (const tex of world.textures) renderer.initTexture(tex);
  }
  const sync = () => {
    cancelAnimationFrame(frameRequest);
    frameRequest = 0;
    last = performance.now();
    if (visible && !document.hidden) queueFrame();
  };
  resize();
  // Compile the hero's shaders without blocking the page (KHR_parallel_shader_compile) before
  // anything can start a frame: the longest freeze drops from ~0.55 s to ~0.2 s (owner, 2026-12-02).
  renderer.setRenderTarget(composer ? composer.readBuffer : null);
  const compiled = renderer.compileAsync(scene, camera);
  renderer.setRenderTarget(null);
  await compiled;
  const ro = new ResizeObserver(() => { resize(); sync(); });
  ro.observe(host);
  const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  io.observe(host);
  still.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  const onContextLost = (event) => {
    event.preventDefault();
    lost = true;
    cancelAnimationFrame(frameRequest);
    delete host.dataset.ready;
    document.documentElement.removeAttribute('data-intro');
    onReady(false);
  };
  renderer.domElement.addEventListener('webglcontextlost', onContextLost);
  resize();
  sync();
  return {
    setPaused(value) { paused = value; sync(); },
    setOffstage(value) { offstage = value; sync(); },
    /** Home hand-off: push 0-1 dives the camera at the ball (a little below 0 pulls back first). */
    setPush(push) {
      if (push === fx.push) return;
      fx.push = push;
      queueFrame();
    },
    /** Where the ball's centre sits on screen, as fractions of the canvas (0-1 from the left and top). */
    ballScreen() {
      onScreen.copy(ball.group.position).project(camera);
      return { x: (onScreen.x + 1) / 2, y: (1 - onScreen.y) / 2 };
    },
    /** Scroll position through this page's stops, 0 to stops.length - 1. */
    setProgress(value) {
      if (value === progress) return;
      progress = value;
      queueFrame();
    },
    dispose() {
      cancelAnimationFrame(frameRequest);
      ro.disconnect();
      io.disconnect();
      still.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      host.removeEventListener('pointermove', onMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      const geometries = new Set(), materials = new Set(), textures = new Set();
      scene.traverse((object) => {
        if (object.geometry) geometries.add(object.geometry);
        for (const material of [object.material, object.customDepthMaterial].flat().filter(Boolean)) {
          materials.add(material);
          for (const value of Object.values(material)) if (value?.isTexture) textures.add(value);
        }
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      textures.forEach((texture) => texture.dispose());
      scene.environment.dispose();
      flood.shadow.dispose();
      mirror?.dispose();
      for (const pass of composer?.passes ?? [grain]) pass.dispose();
      composer?.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      delete host.dataset.ready;
    },
  };
}

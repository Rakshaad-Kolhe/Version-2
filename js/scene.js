// Version 2 scene: a lathe-turned porcelain bowl (emerald glaze, gold rim) holding a mound of powder
// rendered as tens of thousands of GPU points. Colours come from the client's own product photographs.
// Hero: six coloured strata (one per division). Chapters: the mound refills, grain by grain, with one division's powder.
import * as THREE from 'three';
import { RoomEnvironment } from '../vendor/RoomEnvironment.js';

let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

export function createBowl(canvas, { reduced = false, divisions = [] } = {}) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { return null; }
  if (!renderer.getContext()) return null;

  const small = Math.min(innerWidth, innerHeight) < 700;
  const dpr = Math.min(devicePixelRatio, small ? 1.75 : 2);
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  camera.position.set(0, 3.4, 9.2);
  camera.lookAt(0, 0.85, 0);

  const key = new THREE.DirectionalLight('#fff4e0', 2.0); key.position.set(-4, 7, 5); scene.add(key);
  const rim = new THREE.DirectionalLight('#e6d3a8', 1.2); rim.position.set(5, 3, -4); scene.add(rim);
  scene.add(new THREE.HemisphereLight('#fbf8f1', '#16453a', 0.35));

  const group = new THREE.Group(); scene.add(group);

  // ── Bowl: two lathes (glazed outside, pale glaze inside) + gold rim
  const V = (x, y) => new THREE.Vector2(x, y);
  const outerProfile = [V(0.001, 0), V(0.56, 0), V(0.62, 0.05), V(0.63, 0.12), V(0.75, 0.16), V(1.05, 0.26), V(1.38, 0.46), V(1.62, 0.72), V(1.78, 0.98), V(1.85, 1.13)];
  const innerProfile = [V(1.78, 1.13), V(1.72, 1.0), V(1.56, 0.8), V(1.3, 0.6), V(0.95, 0.44), V(0.5, 0.35), V(0.001, 0.33)];
  const glaze = new THREE.MeshPhysicalMaterial({ color: '#076343', roughness: 0.3, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.15, envMapIntensity: 0.22 });
  const inner = new THREE.MeshPhysicalMaterial({ color: '#d9ccb0', roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.8, side: THREE.DoubleSide });
  const seg = small ? 72 : 128;
  const bowlOut = new THREE.Mesh(new THREE.LatheGeometry(outerProfile, seg), glaze);
  const bowlIn = new THREE.Mesh(new THREE.LatheGeometry(innerProfile, seg), inner);
  const gold = new THREE.MeshPhysicalMaterial({ color: '#c9a86a', metalness: 1, roughness: 0.22, envMapIntensity: 1.4 });
  const rimRing = new THREE.Mesh(new THREE.TorusGeometry(1.815, 0.04, 18, seg), gold);
  rimRing.rotation.x = Math.PI / 2; rimRing.position.y = 1.13;
  const footRing = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.018, 10, seg), gold);
  footRing.rotation.x = Math.PI / 2; footRing.position.y = 0.06;
  group.add(bowlOut, bowlIn, rimRing, footRing);

  // soft contact shadow
  const sc = document.createElement('canvas'); sc.width = sc.height = 128;
  const sx = sc.getContext('2d'); const gr = sx.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, 'rgba(8,24,18,.55)'); gr.addColorStop(1, 'rgba(8,24,18,0)'); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.005; group.add(shadow);

  // ── Powder mound (points)
  const N = small ? 13000 : 30000;
  const R = 1.68, BASE = 1.0, PEAK = 0.72;
  const pos = new Float32Array(N * 3), rand = new Float32Array(N), hgt = new Float32Array(N), nrm = new Float32Array(N * 3);
  const colFrom = new Float32Array(N * 3), colTo = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const r = R * Math.sqrt(rnd()), a = rnd() * Math.PI * 2;
    const t = r / R;
    const ripple = 0.025 * Math.sin(a * 5 + r * 7) * t;
    const y = BASE + PEAK * Math.pow(1 - Math.pow(t, 1.55), 1.15) + ripple - rnd() * 0.05;
    pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = y; pos[i * 3 + 2] = Math.sin(a) * r;
    // slope-based normal for shading
    const slope = PEAK * 1.55 * 1.15 * Math.pow(t, 0.55) / R;
    const n = new THREE.Vector3(Math.cos(a) * slope, 1, Math.sin(a) * slope).normalize();
    nrm[i * 3] = n.x; nrm[i * 3 + 1] = n.y; nrm[i * 3 + 2] = n.z;
    rand[i] = rnd(); hgt[i] = (y - BASE) / PEAK;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aNormal', new THREE.BufferAttribute(nrm, 3));
  geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));
  geo.setAttribute('aH', new THREE.BufferAttribute(hgt, 1));
  geo.setAttribute('aFrom', new THREE.BufferAttribute(colFrom, 3));
  geo.setAttribute('aTo', new THREE.BufferAttribute(colTo, 3));

  const powderMat = new THREE.ShaderMaterial({
    uniforms: { uMix: { value: 1 }, uSize: { value: small ? 52 : 46 }, uDpr: { value: dpr }, uTime: { value: 0 }, uLight: { value: new THREE.Vector3(-0.5, 0.85, 0.45).normalize() } },
    vertexShader: /* glsl */`
      attribute vec3 aNormal; attribute float aRand; attribute float aH; attribute vec3 aFrom; attribute vec3 aTo;
      uniform float uMix, uSize, uDpr, uTime; uniform vec3 uLight;
      varying vec3 vCol; varying float vShade;
      void main(){
        // pour from the top down: grains near the peak take the new colour first
        float k = clamp(uMix * 1.6 - (1.0 - aH) * 0.45 - aRand * 0.15, 0.0, 1.0);
        vec3 p = position;
        p.y += k * (1.0 - k) * 0.35 * (0.4 + aRand);          // grains hop as they change
        p.xz *= 1.0 + 0.004 * sin(uTime * 0.8 + aRand * 40.0); // breathing
        vCol = mix(aFrom, aTo, k);
        vShade = 0.58 + 0.5 * max(dot(normalize(aNormal), uLight), 0.0) + aRand * 0.06;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = uSize * uDpr * (0.75 + aRand * 0.5) / -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vCol; varying float vShade;
      void main(){
        vec2 c = gl_PointCoord - 0.5; float d = dot(c, c);
        if (d > 0.25) discard;
        float ball = 1.0 - d * 1.6;                      // tiny spherical highlight per grain
        gl_FragColor = vec4(vCol * vShade * ball, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const powder = new THREE.Points(geo, powderMat);
  group.add(powder);

  // matte underlay in the mound's own shape, so gaps between grains read as depth, not as the white bowl
  const moundProfile = [];
  for (let k = 0; k <= 24; k++) { const t = k / 24; moundProfile.push(V(Math.max(0.001, R * (1 - t)), BASE - 0.06 + PEAK * Math.pow(1 - Math.pow(1 - t, 1.55), 1.15) * 0.97)); }
  moundProfile.reverse();
  const moundMat = new THREE.MeshStandardMaterial({ color: '#c9b48a', roughness: 1, metalness: 0 });
  const mound = new THREE.Mesh(new THREE.LatheGeometry(moundProfile.map(p => V(p.x, p.y)).reverse(), seg), moundMat);
  mound.material.side = THREE.DoubleSide;
  group.add(mound);
  const avg = (arr) => { const c = new THREE.Color(0, 0, 0); for (let i = 0; i < N; i += 7) { c.r += arr[i * 3]; c.g += arr[i * 3 + 1]; c.b += arr[i * 3 + 2]; } const n = Math.ceil(N / 7); c.r /= n; c.g /= n; c.b /= n; return c.multiplyScalar(0.72); };
  const moundFrom = new THREE.Color(), moundTo = new THREE.Color();

  // ── Champagne motes (hero only)
  const M = small ? 90 : 180;
  const mpos = new Float32Array(M * 3), mr = new Float32Array(M);
  for (let i = 0; i < M; i++) { mpos[i * 3] = (rnd() - 0.5) * 9; mpos[i * 3 + 1] = rnd() * 5 - 0.5; mpos[i * 3 + 2] = (rnd() - 0.5) * 5; mr[i] = rnd(); }
  const mgeo = new THREE.BufferGeometry();
  mgeo.setAttribute('position', new THREE.BufferAttribute(mpos, 3)); mgeo.setAttribute('aRand', new THREE.BufferAttribute(mr, 1));
  const moteMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uDpr: { value: dpr }, uAlpha: { value: 1 } },
    vertexShader: `attribute float aRand; uniform float uTime, uDpr; varying float vA;
      void main(){ vec3 p = position; p.y = mod(p.y + uTime * (0.05 + aRand * 0.08), 5.0) - 0.5; p.x += sin(uTime * 0.3 + aRand * 20.0) * 0.15;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = (6.0 + aRand * 10.0) * uDpr / -mv.z * 6.0; gl_Position = projectionMatrix * mv;
        vA = 0.25 + 0.5 * aRand; }`,
    fragmentShader: `uniform float uAlpha; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * vA * uAlpha; gl_FragColor = vec4(0.9, 0.82, 0.62, a); }`,
  });
  const motes = new THREE.Points(mgeo, moteMat); scene.add(motes);

  // ── Colour targets
  const hex = (h) => new THREE.Color(h);
  const strata = divisions.map(d => [hex(d.powder[0]), hex(d.powder[1])]);
  function fill(target, mode) {
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      let a, b;
      if (mode === 'strata') {
        // six bands by height + a slow spiral so the layers read as poured, not painted
        const ang = Math.atan2(pos[i * 3 + 2], pos[i * 3]);
        const band = Math.min(5, Math.max(0, Math.floor((hgt[i] + Math.sin(ang * 2) * 0.04 + (rand[i] - 0.5) * 0.07) * 6)));
        [a, b] = strata[5 - band] || [hex('#efe7d3'), hex('#d9cdae')];
      } else { [a, b] = strata[mode]; }
      c.copy(a).lerp(b, Math.pow(rand[i], 1.4));
      target[i * 3] = c.r; target[i * 3 + 1] = c.g; target[i * 3 + 2] = c.b;
    }
  }
  fill(colTo, 'strata'); colFrom.set(colTo); moundTo.copy(avg(colTo)); moundMat.color.copy(moundTo);
  let current = 'strata', anim = null;

  function setPowder(mode) {
    if (mode === current) return;
    // whatever is showing now becomes the start — if mid-pour, bake each grain's partial colour so nothing jumps
    const m = powderMat.uniforms.uMix.value;
    for (let i = 0; i < N; i++) {
      const k = m >= 1 ? 1 : Math.min(1, Math.max(0, m * 1.6 - (1 - hgt[i]) * 0.45 - rand[i] * 0.15));
      for (let j = 0; j < 3; j++) colFrom[i * 3 + j] = colFrom[i * 3 + j] + (colTo[i * 3 + j] - colFrom[i * 3 + j]) * k;
    }
    moundFrom.copy(moundMat.color);
    fill(colTo, mode); current = mode; moundTo.copy(avg(colTo));
    geo.attributes.aFrom.needsUpdate = true; geo.attributes.aTo.needsUpdate = true;
    if (reduced) { powderMat.uniforms.uMix.value = 1; moundMat.color.copy(moundTo); return; }
    powderMat.uniforms.uMix.value = 0;
    anim = { t: 0, dur: 1.5 };
  }

  // ── Layout (hero → chapters)
  let w = 1, h = 1, layoutT = 0, layoutTarget = 0, time = 0, visible = true;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  // place the bowl's centre on a screen-space band (phones): cast a ray through the band centre onto the z = 0 plane
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hit = new THREE.Vector3();
  function fit(top, bottom) {
    const cy = (top + bottom) / 2;
    ray.setFromCamera(new THREE.Vector2(0, -(cy / h) * 2 + 1), camera);
    ray.ray.intersectPlane(plane, hit);
    const dist = camera.position.distanceTo(hit);
    const ppu = h / (2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    const s = Math.max(0.3, Math.min((bottom - top) * 2.3, w * 0.88) / (3.7 * ppu));
    return { x: 0, y: hit.y - 0.75 * s, s };
  }
  let band = null;
  function placements() {
    const narrow = w / h < 0.85;
    if (narrow && band) return { hero: fit(band.top, band.bottom), ch: fit(80, h * 0.42) };
    return narrow
      ? { hero: { x: 0, y: -0.35, s: 0.72 }, ch: { x: 0, y: 1.25, s: 0.62 } }
      : { hero: { x: 0, y: -0.42, s: 0.92 }, ch: { x: w < 1100 ? 1.55 : 1.75, y: 0.0, s: w < 1100 ? 0.72 : 0.82 } };
  }
  function resize() {
    w = canvas.clientWidth; h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }

  const ease = (t) => t * t * (3 - 2 * t);
  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!visible) return;
    time += reduced ? 0 : dt;
    layoutT += (layoutTarget - layoutT) * Math.min(1, dt * 3.2);
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 2.5); pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 2.5);
    if (anim) { anim.t += dt; const m = Math.min(1, anim.t / anim.dur); powderMat.uniforms.uMix.value = m; moundMat.color.copy(moundFrom).lerp(moundTo, m); if (anim.t >= anim.dur) anim = null; }
    powderMat.uniforms.uTime.value = time; moteMat.uniforms.uTime.value = time;
    moteMat.uniforms.uAlpha.value = Math.max(0, 1 - layoutT * 1.6);

    const P = placements(), e = ease(Math.min(1, Math.max(0, layoutT)));
    group.position.set(P.hero.x + (P.ch.x - P.hero.x) * e, P.hero.y + (P.ch.y - P.hero.y) * e, 0);
    group.scale.setScalar(P.hero.s + (P.ch.s - P.hero.s) * e);
    group.rotation.set(0.06 + pointer.y * 0.08, time * 0.09 + pointer.x * 0.35, 0);
    renderer.render(scene, camera);
  }
  resize();
  requestAnimationFrame(frame);
  addEventListener('resize', resize);
  addEventListener('pointermove', (e) => { pointer.tx = e.clientX / innerWidth - 0.5; pointer.ty = e.clientY / innerHeight - 0.5; }, { passive: true });

  return {
    setLayout(v) { layoutTarget = v; if (reduced) layoutT = v; },
    setPowder,
    setBand(top, bottom) { band = { top, bottom }; },
    setVisible(v) { visible = v; if (v) last = performance.now(); },
  };
}

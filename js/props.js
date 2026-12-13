/* PROPS: one big 3D piece per sub screen, sitting in the background under the
   dark slash veil: a trophy for Trophies, a controller for the Crew party screen,
   an envelope for Contact. They lean toward the pointer and answer the page:
   the trophy spins when a placing is hovered, the controller jolts when a player
   is picked, the envelope opens when a contact link is hovered. */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const cv = document.getElementById("props");
const body = document.body;
const still = matchMedia("(prefers-reduced-motion: reduce)");
const wide = matchMedia("(min-width: 1001px)");

const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: "low-power" });
renderer.setClearColor(0, 0);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
const camera = new THREE.PerspectiveCamera(35, 1, .1, 100);
camera.position.set(0, 0, 20);
const sun = new THREE.DirectionalLight(0xe6ffec, 1.4); sun.position.set(4, 8, 10); scene.add(sun);
const rim = new THREE.DirectionalLight(0x2bff5c, 2.4); rim.position.set(-7, 3, -5); scene.add(rim);
scene.add(new THREE.HemisphereLight(0xe6ffec, 0x05200d, .5));

const mat = (c, metal = 0, rough = .35) => new THREE.MeshPhysicalMaterial({ color: c, metalness: metal, roughness: rough, clearcoat: metal ? 0 : 1, clearcoatRoughness: .1 });
const paper = c => new THREE.MeshStandardMaterial({ color: c, roughness: .82, metalness: 0 });
const C = {
  gold: new THREE.MeshPhysicalMaterial({ color: 0x3dff6b, metalness: 1, roughness: .16, clearcoat: .6, clearcoatRoughness: .05 }),
  deep: mat(0x0b3d1a, .2, .35), black: mat(0x0b120d, 0, .28), shell: mat(0x111a14, 0, .42), key: mat(0x1d2b21, 0, .4),
  pale: mat(0xe6ffec, 0, .3), green: mat(0x2bff5c, 0, .25), mid: mat(0x147a34, 0, .3),
  glow: new THREE.MeshStandardMaterial({ color: 0x2bff5c, emissive: 0x2bff5c, emissiveIntensity: 1.6 }),
  paper: paper(0xe8f5ea), paperB: paper(0xd7eadb), paperF: paper(0xf2fbf3), letter: paper(0x2bff5c), ink: paper(0x06140a),
  wax: mat(0x147a34, 0, .32), waxHi: mat(0x2bff5c, 0, .3),
};

/* ---------- trophy ---------- */
function star(r1, r2, n = 5) {
  const s = new THREE.Shape();
  for (let i = 0; i <= n * 2; i++) {
    const a = Math.PI / 2 + i * Math.PI / n, r = i % 2 ? r2 : r1;
    i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  return s;
}
function trophy() {
  const g = new THREE.Group(), cup = new THREE.Group();
  // one smooth outline, spun: foot, stem with a knot, bowl, rolled lip, inner wall
  const outline = new THREE.SplineCurve([
    [0, 0], [1.55, 0], [1.62, .14], [1.45, .28], [.8, .42], [.42, .62], [.3, .95], [.3, 1.55], [.45, 1.74], [.62, 1.86],
    [.45, 1.98], [.36, 2.15], [.7, 2.42], [1.5, 2.8], [2.15, 3.4], [2.5, 4.2], [2.65, 5.05], [2.74, 5.55], [2.86, 5.72],
    [2.8, 5.84], [2.62, 5.72], [2.45, 5.2], [2.2, 4.4], [1.2, 3.55], [0, 3.35],
  ].map(([x, y]) => new THREE.Vector2(x, y)));
  const body = new THREE.Mesh(new THREE.LatheGeometry(outline.getPoints(260), 128), C.gold);
  cup.add(body);
  for (const s of [-1, 1]) {
    const path = new THREE.CatmullRomCurve3([[2.42, 5.05], [3.35, 5.25], [3.95, 4.7], [3.75, 3.85], [2.95, 3.35], [2.25, 3.4]]
      .map(([x, y]) => new THREE.Vector3(x * s, y, 0)));
    cup.add(new THREE.Mesh(new THREE.TubeGeometry(path, 64, .17, 16), C.gold));
  }
  const emblem = new THREE.Mesh(new THREE.ExtrudeGeometry(star(.78, .34), { depth: .12, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 3 }), C.black);
  emblem.position.set(0, 4.35, 2.42); emblem.rotation.x = -.2; cup.add(emblem);
  cup.position.y = .25; g.add(cup);
  // stepped plinth with a nameplate
  const low = new THREE.Mesh(new RoundedBoxGeometry(4, 1.1, 4, 5, .14), C.black); low.position.y = -.95; g.add(low);
  const high = new THREE.Mesh(new RoundedBoxGeometry(3.2, .7, 3.2, 5, .12), C.deep); high.position.y = -.1; g.add(high);
  const plate = new THREE.Mesh(new RoundedBoxGeometry(2.2, .5, .08, 3, .03), C.gold); plate.position.set(0, -.95, 2.02); g.add(plate);
  for (const c of g.children) c.position.y -= 2.4;      // pivot near the middle
  return g;
}

/* ---------- controller ---------- */
function controller() {
  const g = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(-2.2, 1.35); s.lineTo(2.2, 1.35);
  s.bezierCurveTo(3.5, 1.4, 4.2, .6, 4.45, -.6); s.bezierCurveTo(4.75, -2, 4.15, -2.95, 3.35, -2.85);
  s.bezierCurveTo(2.7, -2.75, 2.35, -1.75, 1.55, -1.3); s.bezierCurveTo(.9, -1.05, -.9, -1.05, -1.55, -1.3);
  s.bezierCurveTo(-2.35, -1.75, -2.7, -2.75, -3.35, -2.85); s.bezierCurveTo(-4.15, -2.95, -4.75, -2, -4.45, -.6);
  s.bezierCurveTo(-4.2, .6, -3.5, 1.4, -2.2, 1.35);
  const shell = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .7, bevelEnabled: true, bevelSize: .4, bevelThickness: .4, bevelSegments: 10, curveSegments: 48 }), C.shell);
  shell.position.z = -.35; g.add(shell);
  const top = .78;
  // shoulder bumpers tucked behind the top edge
  for (const x of [-2.9, 2.9]) { const b = new THREE.Mesh(new RoundedBoxGeometry(1.7, .5, .7, 4, .22), C.deep); b.position.set(x, 1.35, -.1); b.rotation.z = x < 0 ? .12 : -.12; g.add(b); }
  // d-pad: one cross, bevelled
  const cross = new THREE.Shape(), a = .24, b = .72;
  [[-a, b], [a, b], [a, a], [b, a], [b, -a], [a, -a], [a, -b], [-a, -b], [-a, -a], [-b, -a], [-b, a], [-a, a]].forEach(([x, y], i) => i ? cross.lineTo(x, y) : cross.moveTo(x, y));
  const pad = new THREE.Mesh(new THREE.ExtrudeGeometry(cross, { depth: .12, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 3 }), C.key);
  pad.position.set(-2.75, .15, top - .05); g.add(pad);
  // face buttons, each its own shade, domed
  const btns = [];
  const dome = new THREE.SphereGeometry(.3, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2); dome.rotateX(Math.PI / 2); dome.scale(1, 1, .7);
  [[2.75, .8, C.green], [3.4, .15, C.pale], [2.75, -.5, C.mid], [2.1, .15, C.key]].forEach(([x, y, m]) => {
    const btn = new THREE.Mesh(dome, m); btn.position.set(x, y, top - .02); g.add(btn); btns.push(btn);
    const well = new THREE.Mesh(new THREE.TorusGeometry(.34, .05, 8, 32), C.key); well.position.set(x, y, top - .02); g.add(well);
  });
  // sticks: a ring and a dished cap
  const capProf = [[0, .08], [.38, .14], [.46, .1], [.47, -.12], [.3, -.2], [.3, -.4]].map(([x, y]) => new THREE.Vector2(x, y));
  for (const x of [-1.15, 1.15]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.56, .09, 12, 40), C.key); ring.position.set(x, -.6, top - .04); g.add(ring);
    const cap = new THREE.Mesh(new THREE.LatheGeometry(capProf, 40), C.deep); cap.rotation.x = Math.PI / 2; cap.position.set(x, -.6, top + .28); g.add(cap);
  }
  // light bar
  const bar = new THREE.Mesh(new RoundedBoxGeometry(1.4, .14, .08, 3, .04), C.glow); bar.position.set(0, .85, top - .02); g.add(bar);
  g.userData = { btns, top: top - .02, bar };
  return g;
}

/* ---------- envelope ---------- */
function tri(pts) { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; }
function paperPiece(shape, m, z) {
  const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: .03, bevelEnabled: true, bevelSize: .025, bevelThickness: .02, bevelSegments: 2 }), m);
  mesh.position.z = z; return mesh;
}
function envelope() {
  const g = new THREE.Group();
  const W = 7, H = 4.4, w = W / 2 - .04, h = H / 2 - .04;
  g.add(new THREE.Mesh(new RoundedBoxGeometry(W, H, .14, 3, .05), C.paper));
  // the letter, tucked inside
  const letter = new THREE.Group();
  letter.add(new THREE.Mesh(new RoundedBoxGeometry(W - 1.3, H - .7, .04, 2, .015), C.letter));
  const lines = [[2.4, 1.15], [3.4, .7], [3, .25], [3.5, -.2], [1.7, -.65]];
  for (const [len, y] of lines) { const l = new THREE.Mesh(new RoundedBoxGeometry(len, .12, .02, 2, .01), C.ink); l.position.set(-2.3 + len / 2, y, .035); letter.add(l); }
  const sig = new THREE.Mesh(new THREE.ExtrudeGeometry(star(.32, .14), { depth: .02, bevelEnabled: false }), C.green); sig.position.set(1.9, -.8, .03); letter.add(sig);
  letter.position.z = .09; g.add(letter);
  // the pocket: side folds over the bottom fold, each paper layer a touch apart
  g.add(paperPiece(tri([[-w, -h], [w, -h], [0, .15]]), C.paperB, .1));
  g.add(paperPiece(tri([[-w, h], [-w, -h], [.05, -.1]]), C.paper, .15));
  g.add(paperPiece(tri([[w, h], [w, -h], [-.05, -.1]]), C.paper, .16));
  // the flap, hinged on the top edge, with a wax seal at its tip
  const hinge = new THREE.Group(); hinge.position.set(0, h, .22);
  const flap = paperPiece(tri([[-w, 0], [w, 0], [0, -H * .56]]), C.paperF, 0); hinge.add(flap);
  const wax = new THREE.CylinderGeometry(.62, .66, .16, 40, 1); const wp = wax.attributes.position;
  for (let i = 0; i < wp.count; i++) { const x = wp.getX(i), z = wp.getZ(i), r = Math.hypot(x, z); if (r > .3) { const k = 1 + Math.sin(Math.atan2(z, x) * 9) * .05; wp.setX(i, x * k); wp.setZ(i, z * k); } }
  wax.computeVertexNormals(); wax.rotateX(Math.PI / 2);
  const sealG = new THREE.Group(); hinge.add(sealG);
  const seal = new THREE.Mesh(wax, C.wax); seal.position.set(0, -H * .56 + .2, .12); sealG.add(seal);
  const mark = new THREE.Mesh(new THREE.ExtrudeGeometry(star(.3, .13), { depth: .05, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 2 }), C.waxHi);
  mark.position.set(0, -H * .56 + .2, .2); sealG.add(mark);
  g.add(hinge);
  g.userData = { hinge, letter, sealG, open: 0 };
  return g;
}

// where each piece lives (screen fractions, depth) and how it rests
const PROPS = {
  trophies: { obj: trophy(),     at: [.845, .55], scale: .9,   rest: [.12, -.3, .06] },
  crew:     { obj: controller(), at: [.84, .9],  scale: .85,  rest: [-.45, -.45, .26] },
  contact:  { obj: envelope(),   at: [.76, .66], scale: 1.0,  rest: [-.1, -.32, -.1] },
};
for (const p of Object.values(PROPS)) { p.obj.visible = false; p.show = 0; p.kick = 0; scene.add(p.obj); }

function worldAt(fx, fy) {
  const vh = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  return [(fx - .5) * vh * camera.aspect, (.5 - fy) * vh, vh];
}

function size() {
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  wake();
}

let px = .5, py = .5, pxS = .5, pyS = .5, last = 0, raf = 0, t = 0;
const spring = (x, v, to, k, d, dt) => { const a = (to - x) * k - v * d; v += a * dt; return [x + v * dt, v]; };

function frame(now) {
  const dt = Math.min(.04, (now - (last || now)) / 1000); last = now;
  const calm = still.matches;
  t += dt;
  pxS += (px - pxS) * .05; pyS += (py - pyS) * .05;
  const on = wide.matches ? body.dataset.screen : null;
  let busy = false;
  for (const [name, p] of Object.entries(PROPS)) {
    const want = on === name ? 1 : 0;
    if (calm) p.show = want; else { [p.show, p.sv] = spring(p.show, p.sv || 0, want, 60, 11, dt); }
    p.obj.visible = p.show > .01;
    if (want || Math.abs(p.show) > .001 || Math.abs(p.sv || 0) > .001) busy = true;
    if (!p.obj.visible) continue;
    const [x, y, vh] = worldAt(...p.at);
    const s = vh / 11 * p.scale;
    // rises in from below with a little overshoot, sinks away when leaving
    p.obj.position.set(x, y - (1 - p.show) * vh * .6 + (calm ? 0 : Math.sin(t * .9) * .25), -2);
    p.obj.scale.setScalar(s * Math.max(0, .6 + .4 * p.show));
    p.kick = Math.max(0, p.kick - dt * .9);
    const [rx, ry, rz] = p.rest;
    p.obj.rotation.set(rx + (pyS - .5) * .35, ry + (pxS - .5) * .6 + (p.spin || 0), rz + (calm ? 0 : Math.sin(t * .6) * .04));
    if (name === "trophies") {
      // a flick spins it; once slow, it settles facing front again
      p.spinV = (p.spinV || 0) * (1 - dt * 1.6);
      p.spin = (p.spin || 0) + p.spinV * dt;
      if (p.spinV < 1.2) { const home = Math.round(p.spin / (Math.PI * 2)) * Math.PI * 2; p.spin += (home - p.spin) * Math.min(1, dt * 4); }
    }
    if (name === "crew") {
      const j = Math.sin(p.kick * 40) * p.kick * .12;
      p.obj.rotation.z += j; p.obj.position.x += j * 2;
      const beat = window.tezBeat || 0;                                 // a crew song is playing: pulse with it
      p.obj.userData.bar.material.emissiveIntensity = 1.6 + p.kick * 3 + beat * 5;
      if (beat) p.obj.scale.multiplyScalar(1 + beat * .03);
      p.obj.userData.btns.forEach((b, i) => { const lit = Math.max(0, Math.sin(p.kick * 12 - i)) * p.kick; b.position.z = p.obj.userData.top - lit * .12; b.scale.setScalar(1 + lit * .25); });
    }
    if (name === "contact") {
      const u = p.obj.userData;
      [u.open, u.ov] = calm ? [p.want || 0, 0] : spring(u.open, u.ov || 0, p.want || 0, 40, 8, dt);
      const o = Math.max(0, Math.min(1.08, u.open));
      // the flap swings up and back; the letter rises out in front of it; the seal pops off first
      u.hinge.rotation.x = -Math.PI * 1.12 * o;   // past upright, so it leans back
      u.letter.position.y = Math.max(0, o - .25) / .83 * 2.9;
      u.hinge.position.z = .22 - Math.min(1, o * 1.6) * .2;   // the open flap tucks behind the letter
      u.letter.rotation.z = Math.max(0, o - .25) * .06;
      const sv = Math.max(0, 1 - o * 3); u.sealG.scale.setScalar(sv); u.sealG.visible = sv > .01;
    }
  }
  renderer.render(scene, camera);
  raf = 0;
  if (!calm && !document.hidden && busy) raf = requestAnimationFrame(frame);
}
function wake() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }

addEventListener("pointermove", e => { px = e.clientX / innerWidth; py = e.clientY / innerHeight; }, { passive: true });
addEventListener("resize", size);
document.addEventListener("visibilitychange", wake);
still.addEventListener("change", wake);
wide.addEventListener("change", wake);
new MutationObserver(wake).observe(body, { attributes: true, attributeFilter: ["data-screen"] });

// the page talks to the props
document.addEventListener("pointerover", e => {
  if (e.target.closest("#ladder > li")) { const p = PROPS.trophies; p.spinV = Math.max(p.spinV || 0, 9); wake(); }
  const c = e.target.closest("#channels a, #channels button");
  PROPS.contact.want = c ? 1 : 0; wake();
});
document.addEventListener("focusin", e => { if (e.target.closest("#channels")) { PROPS.contact.want = 1; wake(); } });
document.addEventListener("focusout", e => { if (e.target.closest("#channels")) { PROPS.contact.want = 0; wake(); } });
new MutationObserver(() => { PROPS.crew.kick = 1; wake(); })
  .observe(document.getElementById("crew-list"), { subtree: true, attributes: true, attributeFilter: ["aria-selected"] });

size();

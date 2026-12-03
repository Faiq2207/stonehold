import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { THREE };
export const TIER = { v: 1 };
export const tierPick = (a, b, c) => [a, b, c][TIER.v - 1];
let seed = 7;
export const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

function canvasTex(w, h, draw, rep = [1, 1]) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const noise = (x, w, h, n, a) => { for (let i = 0; i < n; i++) { x.fillStyle = `rgba(${rand() < .5 ? '0,0,0' : '255,255,255'},${a * rand()})`; x.fillRect(rand() * w, rand() * h, 1 + rand() * 3, 1 + rand() * 3); } };

export const T = {
  planks: (base = '#b07842', rows = 6, vertical = false) => canvasTex(256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      const sh = (rand() - .5) * 30; x.fillStyle = `rgba(${sh > 0 ? '255,230,200' : '60,30,10'},${Math.abs(sh) / 140})`; x.fillRect(0, r * rh, w, rh);
      for (let k = 0; k < 18; k++) { x.strokeStyle = `rgba(70,35,10,${.08 + rand() * .15})`; x.lineWidth = 1 + rand(); x.beginPath(); const yy = r * rh + rand() * rh; x.moveTo(0, yy); x.bezierCurveTo(w * .3, yy + (rand() - .5) * 6, w * .6, yy + (rand() - .5) * 6, w, yy + (rand() - .5) * 4); x.stroke(); }
      x.fillStyle = 'rgba(45,22,6,.85)'; x.fillRect(0, r * rh, w, 3);
      x.fillStyle = 'rgba(255,220,170,.25)'; x.fillRect(0, r * rh + 3, w, 2);
      const jx = rand() * w; x.fillStyle = 'rgba(45,22,6,.7)'; x.fillRect(jx, r * rh, 3, rh);
      if (rand() < .5) { x.fillStyle = 'rgba(60,30,10,.5)'; x.beginPath(); x.ellipse(rand() * w, r * rh + rh / 2, 6, 3, 0, 0, 7); x.fill(); }
    }
    noise(x, w, h, 1500, .08);
  }, [1, 1]),
  stone: (base = '#a49c90') => canvasTex(256, 256, (x, w, h) => {
    x.fillStyle = '#5d5750'; x.fillRect(0, 0, w, h);
    const rows = 5, rh = h / rows;
    for (let r = 0; r < rows; r++) { let cx = -(r % 2) * 30; while (cx < w) { const bw = 40 + rand() * 40; const g = x.createLinearGradient(0, r * rh, 0, r * rh + rh); const l = (rand() - .5) * 30; const c = new THREE.Color(base).offsetHSL(0, 0, l / 255); g.addColorStop(0, '#' + c.clone().offsetHSL(0, 0, .08).getHexString()); g.addColorStop(1, '#' + c.clone().offsetHSL(0, 0, -.08).getHexString()); x.fillStyle = g; x.beginPath(); x.roundRect(cx + 3, r * rh + 3, bw - 6, rh - 6, 8); x.fill(); cx += bw; } }
    noise(x, w, h, 2500, .12);
  }),
  tiles: (base = '#e0782e') => canvasTex(128, 128, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); noise(x, w, h, 600, .1); }),
  grass: () => canvasTex(256, 256, (x, w, h) => {
    x.fillStyle = '#56a534'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 30); const c = rand() < .5 ? 'rgba(140,215,80,' : 'rgba(40,110,25,'; x.save(); x.translate(rand() * w, rand() * h); g.addColorStop(0, c + '.35)'); g.addColorStop(1, c + '0)'); x.fillStyle = g; x.fillRect(-30, -30, 60, 60); x.restore(); }
    for (let i = 0; i < 1400; i++) { x.strokeStyle = rand() < .5 ? 'rgba(170,235,100,.5)' : 'rgba(30,90,20,.4)'; x.lineWidth = 1; const a = rand() * w, b = rand() * h; x.beginPath(); x.moveTo(a, b); x.lineTo(a + (rand() - .5) * 3, b - 3 - rand() * 4); x.stroke(); }
  }, [1, 1]),
  dirt: () => canvasTex(256, 128, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8a5a32'); g.addColorStop(1, '#5d3a1e'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(${rand() < .5 ? '40,25,10' : '170,130,90'},.5)`; x.beginPath(); x.ellipse(rand() * w, rand() * h, 3 + rand() * 6, 2 + rand() * 4, 0, 0, 7); x.fill(); }
    for (let i = 0; i < 25; i++) { x.fillStyle = '#9a948a'; x.beginPath(); x.ellipse(rand() * w, h * .3 + rand() * h * .7, 4 + rand() * 6, 3 + rand() * 4, 0, 0, 7); x.fill(); }
    noise(x, w, h, 1200, .15);
  }),
  cloth: (base) => canvasTex(128, 128, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 4) { x.fillStyle = 'rgba(0,0,0,.05)'; x.fillRect(i, 0, 2, h); x.fillRect(0, i, w, 2); } noise(x, w, h, 500, .08); }),
};

const matCache = {};
export const M = {
  std: (o) => new THREE.MeshStandardMaterial({ roughness: .85, metalness: 0, ...o }),
  wood: (c = '#b07842', rows = 6) => M.std({ map: T.planks(c, rows), roughness: .8 }),
  beam: (c = '#7a4a24') => M.std({ map: T.planks(c, 2), roughness: .8 }),
  iron: () => M.std({ color: '#4a4d55', metalness: .7, roughness: .4 }),
  gold: () => M.std({ color: '#e9b53a', metalness: .8, roughness: .3 }),
  stone: (c) => M.std({ map: T.stone(c), roughness: .95 }),
};

export function box(w, h, d, mat, x = 0, y = 0, z = 0, r = 0.02) {
  const g = r > 0 ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)) : new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m;
}
export function cyl(rt, rb, h, mat, x = 0, y = 0, z = 0, seg = 20) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; }
export function sph(r, mat, x, y, z, sx = 1, sy = 1, sz = 1, detail = 1) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, detail), mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = m.receiveShadow = true; return m; }

// grass tile base like the painted sprites: grass top, dirt sides, pebbles, tufts
export function tileBase(g, s) {
  const dirt = M.std({ map: T.dirt(), roughness: 1 });
  const top = M.std({ map: T.grass(), roughness: 1 });
  top.map.repeat.set(s / 2, s / 2);
  g.add(box(s, .32, s, dirt, 0, -.2, 0, .03));
  const gt = box(s + .02, .1, s + .02, top, 0, -.03, 0, .05); g.add(gt);
  // grass overhang lumps on the edges
  const gm = M.std({ color: '#5aa835', roughness: 1 });
  for (let i = 0; i < s * 14; i++) {
    const side = Math.floor(rand() * 4), t = (rand() - .5) * s, e = s / 2;
    const [x, z] = side == 0 ? [t, e] : side == 1 ? [e, t] : side == 2 ? [t, -e] : [-e, t];
    g.add(sph(.05 + rand() * .05, gm, x, -.06 - rand() * .06, z, 1.4, .7, 1.4, 0));
  }
  const rock = M.std({ color: '#9b958b', roughness: .9, flatShading: true });
  for (let i = 0; i < s * 3; i++) { const side = rand() < .5, t = (rand() - .5) * s * .95, e = s / 2 + .01; const x = side ? t : e, z = side ? e : t; g.add(sph(.04 + rand() * .05, rock, x, -.18 - rand() * .12, z, 1.3, .8, 1.1, 0)); }
  return top;
}
export function tufts(g, s, n, avoid = () => false) {
  const gm = [M.std({ color: '#7cc84a' }), M.std({ color: '#4f9a2e' })];
  for (let i = 0; i < n; i++) { const x = (rand() - .5) * s * .94, z = (rand() - .5) * s * .94; if (avoid(x, z)) continue; for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.015, .1 + rand() * .07, 4), gm[k % 2]); c.position.set(x + (rand() - .5) * .05, .07, z + (rand() - .5) * .05); c.rotation.set((rand() - .5) * .6, 0, (rand() - .5) * .6); c.castShadow = true; g.add(c); } }
  const fl = [M.std({ color: '#fff4d0' }), M.std({ color: '#ffd34d' }), M.std({ color: '#ff8fb0' })];
  for (let i = 0; i < n / 4; i++) { const x = (rand() - .5) * s * .92, z = (rand() - .5) * s * .92; if (avoid(x, z)) continue; g.add(sph(.025, fl[i % 3], x, .06, z)); }
}
export function rivets(g, mat, pts) { for (const p of pts) g.add(sph(.018, mat, ...p)); }

export async function render(build, footprint, out = 1024) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(out, out); renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15; renderer.outputColorSpace = THREE.SRGBColorSpace;
  document.body.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const g = new THREE.Group(); scene.add(g); build(g);
  scene.add(new THREE.HemisphereLight(0xdff2ff, 0x5a7a3a, 1.35));
  const sun = new THREE.DirectionalLight(0xfff1d8, 2.6); sun.position.set(-3, 7, 5); sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096); const sc = sun.shadow.camera; sc.left = sc.bottom = -footprint * 1.4; sc.right = sc.top = footprint * 1.4; sc.near = .1; sc.far = 30; sun.shadow.bias = -0.0004; sun.shadow.normalBias = .01; sun.shadow.radius = 3;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xbfd8ff, .6); fill.position.set(6, 3, -2); scene.add(fill);
  const half = footprint * 0.78;
  const cam = new THREE.OrthographicCamera(-half, half, half * 1.15, -half * .85, .1, 100);
  const d = 20, el = Math.PI / 6, yaw = Math.PI / 4;
  cam.position.set(d * Math.cos(el) * Math.sin(yaw), d * Math.sin(el) + footprint * .25, d * Math.cos(el) * Math.cos(yaw));
  cam.lookAt(0, footprint * .25, 0);
  renderer.render(scene, cam);
  // where the footprint diamond lands in the picture, so the sprite can be anchored to its tiles
  const h = footprint / 2, pts = [[-h, 0, -h], [h, 0, -h], [h, 0, h], [-h, 0, h]].map(p => new THREE.Vector3(...p).project(cam)).map(v => [(v.x + 1) / 2 * out, (1 - v.y) / 2 * out]);
  return { url: renderer.domElement.toDataURL('image/png'), dia: [Math.min(...pts.map(p => p[0])), Math.max(...pts.map(p => p[0])), Math.max(...pts.map(p => p[1]))] };
}

// invisible ground that only shows shadows, for things that stand on the village grass
export function shadowGround(g, s) { const p = new THREE.Mesh(new THREE.PlaneGeometry(s * 1.02, s * 1.02), new THREE.ShadowMaterial({ opacity: .32 })); p.rotation.x = -Math.PI / 2; p.receiveShadow = true; g.add(p); }
export const glow = (c, i = 2) => M.std({ color: c, emissive: c, emissiveIntensity: i * .42, roughness: .6 });

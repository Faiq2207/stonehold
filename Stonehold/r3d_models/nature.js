import { THREE, M, rand } from './lib.js';
// smooth 3D value noise for lumpy, organic shapes
const hash = (x, y, z) => { let h = x * 374761393 + y * 668265263 + z * 1274126177; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
const sm = t => t * t * (3 - 2 * t);
export function noise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = sm(x - xi), yf = sm(y - yi), zf = sm(z - zi); let v = 0;
  for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) v += hash(xi + a, yi + b, zi + c) * (a ? xf : 1 - xf) * (b ? yf : 1 - yf) * (c ? zf : 1 - zf);
  return v;
}
// a sphere pushed in and out by noise, coloured darker underneath and lighter on top
export function lump(r, seg, amp, freq, cBot, cTop, opt = {}) {
  const g = new THREE.SphereGeometry(r, seg, Math.max(6, Math.round(seg * .75))), p = g.attributes.position, col = [], v = new THREE.Vector3(), off = rand() * 100;
  const a = new THREE.Color(cBot), b = new THREE.Color(cTop), moss = opt.moss ? new THREE.Color(opt.moss) : null;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); const n = v.clone().normalize();
    const d = 1 + (noise3(n.x * freq + off, n.y * freq, n.z * freq) - .5) * 2 * amp + (noise3(n.x * freq * 2.7, n.y * freq * 2.7 + off, n.z * freq * 2.7) - .5) * amp * .6;
    v.multiplyScalar(d); if (opt.flatBottom && v.y < -r * opt.flatBottom) v.y = -r * opt.flatBottom; p.setXYZ(i, v.x, v.y, v.z);
    const t = Math.min(1, Math.max(0, (n.y + 1) / 2 + (rand() - .5) * .12)), c = a.clone().lerp(b, t);
    if (moss && n.y > .55 && noise3(n.x * 4 + off, n.y * 4, n.z * 4) > .45) c.lerp(moss, .85);
    col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: opt.rough ?? .85, flatShading: !!opt.flat }));
  m.castShadow = m.receiveShadow = true; return m;
}
const bark = () => M.std({ color: '#6a4528', roughness: 1 });
export function oak(s = 1) {
  const g = new THREE.Group();
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(.11 * s, .19 * s, .85 * s, 10, 3), bark()); tr.position.y = .42 * s; tr.castShadow = true; g.add(tr);
  for (const a of [0, 2.1, 4.2]) { const r = new THREE.Mesh(new THREE.ConeGeometry(.08 * s, .32 * s, 6), bark()); r.position.set(Math.cos(a) * .16 * s, .07 * s, Math.sin(a) * .16 * s); r.rotation.set(Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2); g.add(r); }
  const br = new THREE.Mesh(new THREE.CylinderGeometry(.04 * s, .07 * s, .5 * s, 6), bark()); br.position.set(.16 * s, .82 * s, 0); br.rotation.z = -.8; g.add(br);
  const pal = [['#2f6b1f', '#7cc443'], ['#356f22', '#8fd04c'], ['#2a5f1b', '#6db83c']];
  for (const [x, y, z, r] of [[0, 1.12, 0, .5], [.34, .98, .12, .36], [-.32, .98, -.08, .38], [.06, 1.0, -.34, .35], [-.12, .96, .32, .35], [.08, 1.4, .02, .34], [.28, 1.24, -.2, .28]]) {
    const p = pal[Math.floor(rand() * 3)], l = lump(r * s, 14, .16, 2.2, p[0], p[1]); l.position.set(x * s, y * s, z * s); g.add(l);
  }
  return g;
}
export function pine(s = 1) {
  const g = new THREE.Group();
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(.05 * s, .09 * s, .5 * s, 8), bark()); tr.position.y = .25 * s; tr.castShadow = true; g.add(tr);
  for (let i = 0; i < 4; i++) {
    const r = (.42 - i * .085) * s, h = .48 * s, geo = new THREE.ConeGeometry(r, h, 11, 2), p = geo.attributes.position, col = [], a = new THREE.Color('#1f5228'), b = new THREE.Color('#4f9f4c');
    for (let k = 0; k < p.count; k++) { const y = p.getY(k), x = p.getX(k), z = p.getZ(k); if (y < -h / 2 + .01) { const w = 1 + (rand() - .5) * .25; p.setXYZ(k, x * w, y - rand() * .05 * s, z * w); } const t = (y + h / 2) / h; const c = a.clone().lerp(b, .25 + t * .6 + (rand() - .5) * .1); col.push(c.r, c.g, c.b); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, flatShading: true })); m.position.y = (.48 + i * .24) * s; m.rotation.y = rand() * 3; m.castShadow = m.receiveShadow = true; g.add(m);
  }
  return g;
}
export function bush(s = 1, berries = true) {
  const g = new THREE.Group();
  for (const [x, z, r] of [[0, 0, .26], [.17, .1, .19], [-.16, .08, .2], [.02, -.16, .19], [.1, -.04, .17]]) { const l = lump(r * s, 12, .18, 2.5, '#2f6b1f', '#86cc49'); l.position.set(x * s, (.12 + r * .35) * s, z * s); g.add(l); }
  if (berries) for (let i = 0; i < 10; i++) { const a = rand() * 6.28, m = new THREE.Mesh(new THREE.SphereGeometry(.035 * s, 8, 6), M.std({ color: i % 3 ? '#c4304a' : '#5a3fb0', roughness: .25 })); m.position.set(Math.cos(a) * .24 * s, (.18 + rand() * .2) * s, Math.sin(a) * .24 * s + .04 * s); g.add(m); }
  return g;
}
export function rock(r, sy = .7, mossy = true) {
  const m = lump(r, 12, .2, 1.6, '#6f6a62', '#c4beb2', { flat: true, rough: .95, moss: mossy ? '#6aa83a' : null, flatBottom: .55 });
  m.scale.set(1, sy, 1.05); m.position.y = r * sy * .5; m.rotation.y = rand() * 6; return m;
}

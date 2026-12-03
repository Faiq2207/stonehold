import { THREE, M, T, box, cyl, sph, tileBase, tufts, rand, tierPick, TIER } from './lib.js';
function tent(g, x, z, ry, col, s = 1) {
  const t = new THREE.Group(); t.position.set(x, 0, z); t.rotation.y = ry; t.scale.setScalar(s); g.add(t);
  const cl = M.std({ map: T.cloth(col), roughness: .9, side: THREE.DoubleSide });
  const w = .62, h = .58, L = .8, sl = Math.atan2(w / 2, h), ln = Math.hypot(w / 2, h);
  for (const sg of [1, -1]) { const p = box(.025, ln, L, cl, sg * w / 4, h / 2, 0, .005); p.rotation.z = sg * sl; t.add(p); }
  const shp = new THREE.Shape(); shp.moveTo(-w / 2, 0); shp.lineTo(w / 2, 0); shp.lineTo(0, h); shp.closePath();
  const back = new THREE.Mesh(new THREE.ShapeGeometry(shp), cl); back.position.z = -L / 2; back.castShadow = true; t.add(back);
  const fl = new THREE.Mesh(new THREE.ShapeGeometry((() => { const s2 = new THREE.Shape(); s2.moveTo(-w / 2, 0); s2.lineTo(0, 0); s2.lineTo(0, h); s2.closePath(); return s2 })()), cl); fl.position.z = L / 2; fl.rotation.y = -.5; fl.position.x = -.02; t.add(fl);
  const dark = new THREE.Mesh(new THREE.ShapeGeometry((() => { const s2 = new THREE.Shape(); s2.moveTo(-w / 2.6, 0); s2.lineTo(w / 2.6, 0); s2.lineTo(0, h * .8); s2.closePath(); return s2 })()), M.std({ color: '#2a1a10' })); dark.position.z = L / 2 - .02; t.add(dark);
  const pole = M.beam('#6e4120');
  t.add(cyl(.02, .02, h + .14, pole, 0, (h + .14) / 2, L / 2 + .02, 8)); t.add(cyl(.02, .02, h + .14, pole, 0, (h + .14) / 2, -L / 2 - .02, 8));
  const rp = cyl(.012, .012, L + .1, pole, 0, h + .01, 0, 6); rp.rotation.x = Math.PI / 2; t.add(rp);
  for (const sg of [1, -1]) t.add(cyl(.015, .02, .08, pole, sg * (w / 2 + .12), .04, L / 2 + .05, 6));
}
export function buildCamp(g) {
  tileBase(g, 3);
  // trampled dirt yard
  const yard = new THREE.Mesh(new THREE.CircleGeometry(1.15, 40), M.std({ map: T.cloth('#c4a06a'), roughness: 1 })); yard.rotation.x = -Math.PI / 2; yard.position.set(.1, .022, .1); yard.scale.set(1.15, 1, 1); yard.receiveShadow = true; g.add(yard);
  tufts(g, 3, 70, (x, z) => Math.hypot(x - .1, z - .1) < 1.25);
  // tents at the back
  tent(g, -.85, -.95, .35, tierPick('#c9392b', '#2f6fd6', '#7d3fc9')); tent(g, .55, -1.05, -.25, tierPick('#e8d8b0', '#e8e2d6', '#f2d27a'), .9); tent(g, -1.1, .45, 1.25, tierPick('#2f6fd6', '#c9392b', '#2f6fd6'), .85);
  if (TIER.v >= 2) { const sw = M.stone(tierPick('', '#a49c90', '#ece6da')); for (let i = 0; i < 9; i++) { const a = -2.6 + i * .27; g.add(box(.22, .26, .16, sw, .1 + Math.cos(a) * 1.38, .13, .1 + Math.sin(a) * 1.38, .03)); } }
  if (TIER.v >= 3) { for (const [x, z] of [[-1.35, -1.35], [1.35, -1.35]]) { g.add(cyl(.03, .03, 1.1, M.gold(), x, .55, z, 8)); g.add(box(.02, .3, .4, M.std({ map: T.cloth('#7d3fc9'), side: THREE.DoubleSide }), x, .92, z + .2, .005)); g.add(sph(.05, M.gold(), x, 1.12, z)); } }
  // fire pit
  const st = M.std({ color: '#8f8a80', roughness: .9, flatShading: true });
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.add(sph(.065, st, .1 + Math.cos(a) * .24, .05, .05 + Math.sin(a) * .24, 1.2, .8, 1, 0)); }
  const lg = M.beam('#5a3519');
  for (let i = 0; i < 4; i++) { const l = cyl(.04, .04, .36, lg, .1, .08, .05, 8); l.rotation.set(Math.PI / 2, 0, i * .8); l.rotation.order = 'YXZ'; l.rotation.y = i * .8; g.add(l); }
  const fireO = M.std({ color: '#ff7a1a', emissive: '#ff5a00', emissiveIntensity: 2.2, roughness: 1 }), fireY = M.std({ color: '#ffe07a', emissive: '#ffc02a', emissiveIntensity: 2.5 });
  for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.07, .3 + rand() * .12, 8), fireO); c.position.set(.1 + (rand() - .5) * .14, .22, .05 + (rand() - .5) * .14); c.rotation.z = (rand() - .5) * .3; g.add(c); }
  const cy = new THREE.Mesh(new THREE.ConeGeometry(.06, .24, 8), fireY); cy.position.set(.1, .2, .05); g.add(cy);
  const pl = new THREE.PointLight(0xff9a3a, 1.2, 1.4, 2); pl.position.set(.1, .35, .05); g.add(pl);
  // cooking spit
  for (const sg of [1, -1]) { const p = cyl(.018, .018, .45, lg, .1 + sg * .3, .22, .05, 6); p.rotation.z = sg * .15; g.add(p); }
  const sp = cyl(.012, .012, .68, M.iron(), .1, .43, .05, 6); sp.rotation.z = Math.PI / 2; g.add(sp);
  g.add(box(.05, .12, .1, M.std({ color: '#2b2b30', metalness: .5, roughness: .5 }), .1, .38, .05, .02));
  // log benches
  const bark = M.std({ map: T.planks('#7a4a24', 3), roughness: .95 });
  for (const [x, z, r] of [[-.45, .45, .8], [.75, -.3, -.3], [.65, .7, .9]]) { const b = cyl(.08, .08, .55, bark, x, .08, z, 12); b.rotation.set(0, r, Math.PI / 2); b.rotation.order = 'YXZ'; b.rotation.y = r; b.rotation.z = Math.PI / 2; g.add(b); }
  // weapon rack
  const wr = new THREE.Group(); wr.position.set(1.12, 0, -.35); wr.rotation.y = -Math.PI / 2; g.add(wr);
  wr.add(box(.62, .05, .06, lg, 0, .45, 0, .01)); wr.add(box(.62, .05, .06, lg, 0, .15, 0, .01)); wr.add(box(.05, .55, .06, lg, -.3, .27, 0, .01)); wr.add(box(.05, .55, .06, lg, .3, .27, 0, .01));
  const steel = M.std({ color: '#cfd4da', metalness: .75, roughness: .3 });
  for (let i = 0; i < 4; i++) { const sw = box(.025, .5, .05, steel, -.2 + i * .13, .33, .05, .005); sw.rotation.z = .08; wr.add(sw); wr.add(box(.08, .02, .04, M.gold(), -.2 + i * .13, .55, .05, .005)); }
  const shield = cyl(.13, .13, .03, M.std({ color: '#c9392b' }), 0, .3, -.06, 20); shield.rotation.x = Math.PI / 2; wr.add(shield);
  // banner pole
  g.add(cyl(.03, .035, 1.5, lg, -1.3, .75, -1.3, 8)); g.add(sph(.05, M.gold(), -1.3, 1.52, -1.3));
  const ban = box(.02, .42, .32, M.std({ map: T.cloth('#2f6fd6'), roughness: .9 }), -1.3, 1.22, -1.12, .005); g.add(ban);
  const em = cyl(.07, .07, .03, M.gold(), -1.28, 1.24, -1.12, 16); em.rotation.z = Math.PI / 2; g.add(em);
  // crates and barrels
  g.add(box(.24, .22, .24, M.wood('#b07842', 3), 1.15, .11, .9, .02)); g.add(box(.18, .16, .18, M.wood('#c48a4e', 3), 1.18, .3, .88, .02));
  const iron = M.iron(); for (const [x, z] of [[-1.2, 1.15], [-.98, 1.22]]) { g.add(cyl(.1, .09, .24, M.wood('#9a6634', 1), x, .12, z, 14)); }
  // fence posts at front corners
  for (const [x, z] of [[1.4, 1.4], [1.4, .9], [.9, 1.4], [-1.4, 1.4], [1.4, -1.4]]) g.add(cyl(.04, .045, .3, lg, x, .15, z, 7));
  // target dummy
  g.add(cyl(.025, .025, .5, lg, 1.15, .25, .3, 6)); const tg = cyl(.12, .12, .04, M.std({ color: '#f3e6c6' }), 1.15, .42, .3, 18); tg.rotation.z = Math.PI / 2; g.add(tg);
  const tr = cyl(.07, .07, .045, M.std({ color: '#d8392b' }), 1.155, .42, .3, 18); tr.rotation.z = Math.PI / 2; g.add(tr);
}

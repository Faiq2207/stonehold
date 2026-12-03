import { THREE, M, T, box, cyl, sph, tileBase, tufts, rand, tierPick, TIER, shadowGround, glow } from './lib.js';
const ring = (r, t, mat, x, y, z, seg = 40) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 10, seg), mat); m.rotation.x = Math.PI / 2; m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
const cone = (r, h, mat, x, y, z, seg = 16) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
function flame(g, x, y, z, s = 1) {
  const o = glow('#ff7a1a', 2.4), yel = glow('#ffe07a', 2.6);
  for (let i = 0; i < 4; i++) { const c = cone(.05 * s, (.22 + rand() * .1) * s, o, x + (rand() - .5) * .07 * s, y + .1 * s, z + (rand() - .5) * .07 * s, 8); c.rotation.z = (rand() - .5) * .3; g.add(c); }
  g.add(cone(.045 * s, .18 * s, yel, x, y + .08 * s, z, 8));
}
function banner(g, x, z, h, col, gold) {
  g.add(cyl(.025, .025, h, gold ? M.gold() : M.beam('#6e4120'), x, h / 2, z, 8));
  g.add(sph(.04, M.gold(), x, h + .02, z));
  const b = box(.02, .32, .22, M.std({ map: T.cloth(col), side: THREE.DoubleSide }), x, h - .2, z + .12, .005); g.add(b);
}
const stoneT = () => M.stone(tierPick('#a49c90', '#9aa4b0', '#ece6da'));
const trimT = () => tierPick(M.iron(), M.std({ color: '#c9ced6', metalness: .7, roughness: .3 }), M.gold());
const clothT = () => tierPick('#c9392b', '#2f6fd6', '#7d3fc9');

/* Hero altar: raised dais, two braziers, glowing rune circle, guardian obelisk */
export function buildAltar(g) {
  tileBase(g, 2); tufts(g, 2, 30, (x, z) => Math.abs(x) < .8 && Math.abs(z) < .8);
  const st = stoneT(), st2 = M.stone(tierPick('#8f877b', '#7f8a98', '#d8d0c0'));
  g.add(box(1.6, .14, 1.6, st2, 0, .07, 0, .03)); g.add(box(1.3, .14, 1.3, st, 0, .21, 0, .03)); g.add(box(1.0, .1, 1.0, st2, 0, .33, 0, .02));
  for (const sg of [-1, 1]) for (let i = 0; i < 2; i++) g.add(box(.4, .07, .14, st, sg * 0 + 0, .1 + i * .14, .72 - i * .14, .02));
  const runeC = tierPick('#ff8a1e', '#4ad0ff', '#c88cff');
  g.add(ring(.34, .025, glow(runeC, 2.2), 0, .39, 0)); g.add(ring(.22, .015, glow(runeC, 2.2), 0, .39, 0));
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const r = box(.05, .012, .1, glow(runeC, 2), Math.cos(a) * .28, .39, Math.sin(a) * .28, .003); r.rotation.y = -a; g.add(r); }
  const core = sph(.08, glow(runeC, 3), 0, .48, 0); g.add(core);
  // braziers on poles
  const trim = trimT();
  for (const [x, z] of [[-.62, .62], [.62, -.62]]) {
    g.add(cyl(.035, .045, .7, trim, x, .35 + .14, z, 10));
    g.add(cyl(.12, .07, .1, trim, x, .88, z, 14)); g.add(ring(.12, .015, M.gold(), x, .93, z, 20));
    flame(g, x, .9, z, 1.1);
  }
  // obelisk at the back
  g.add(box(.26, .9, .26, st2, -.42, .83, -.42, .03)); g.add(cone(.19, .22, st2, -.42, 1.39, -.42, 4).rotateY(Math.PI / 4));
  g.add(box(.06, .5, .02, glow(runeC, 1.6), -.42, .85, -.28, .005)); g.add(box(.02, .5, .06, glow(runeC, 1.6), -.28, .85, -.42, .005));
  if (TIER.v >= 2) { banner(g, .7, .7, 1.0, clothT(), TIER.v >= 3); }
  if (TIER.v >= 3) { for (const [x, z] of [[.66, -.1], [-.1, .66]]) { g.add(cyl(.07, .08, .7, st, x, .5, z, 12)); g.add(sph(.08, glow('#c88cff', 2.5), x, .92, z)); } }
}

/* Mortar: stubby barrel pointing up, in a round sandbag pit */
export function buildMortar(g) {
  tileBase(g, 2); tufts(g, 2, 30, (x, z) => Math.hypot(x, z) < .9);
  const pit = M.std({ map: T.dirt(), roughness: 1 }); const fl = new THREE.Mesh(new THREE.CircleGeometry(.62, 32), pit); fl.rotation.x = -Math.PI / 2; fl.position.y = .025; fl.receiveShadow = true; g.add(fl);
  // wall of sandbags (tier 1), stone blocks (2), stone with gold rim (3)
  const bag = tierPick(M.std({ map: T.cloth('#c8b27a'), roughness: 1 }), M.stone('#9aa4b0'), M.stone('#ece6da'));
  for (let row = 0; row < 3; row++) { const n = 16 - row; for (let i = 0; i < n; i++) { const a = (i + row * .5) / n * Math.PI * 2, r = .74 - row * .03;
    const b = TIER.v == 1 ? sph(.14, bag, Math.cos(a) * r, .08 + row * .13, Math.sin(a) * r, 1.15, .62, .8, 2) : box(.26, .14, .17, bag, Math.cos(a) * r, .08 + row * .14, Math.sin(a) * r, .04); b.rotation.y = -a + Math.PI / 2; g.add(b); } }
  if (TIER.v >= 3) g.add(ring(.74, .03, M.gold(), 0, .44, 0, 48));
  // mount and barrel
  const wood = TIER.v == 1 ? M.beam('#6e4120') : M.iron(), metal = tierPick(M.std({ color: '#2e3035', metalness: .6, roughness: .45 }), M.std({ color: '#3a4250', metalness: .7, roughness: .35 }), M.std({ color: '#26222e', metalness: .7, roughness: .3 }));
  g.add(cyl(.38, .42, .12, wood, 0, .09, 0, 20));
  for (const sg of [-1, 1]) g.add(box(.08, .32, .3, wood, sg * .22, .3, 0, .02));
  const bar = new THREE.Group(); bar.position.set(0, .38, 0); bar.rotation.x = -.5; g.add(bar);
  bar.add(cyl(.22, .26, .5, metal, 0, .18, 0, 24)); bar.add(cyl(.27, .27, .07, metal, 0, .42, 0, 24));
  bar.add(cyl(.17, .17, .02, M.std({ color: '#0b0b0d' }), 0, .462, 0, 20));
  const band = TIER.v >= 3 ? M.gold() : trimT(); for (const y of [.02, .24]) bar.add(cyl(.27, .27, .045, band, 0, y, 0, 24));
  const ax = cyl(.06, .06, .52, metal, 0, .02, 0, 12); ax.rotation.z = Math.PI / 2; bar.add(ax);
  // cannonball pile
  const ball = M.std({ color: '#1d1e21', metalness: .5, roughness: .4 });
  for (const [x, y, z] of [[.46, .1, .3], [.36, .1, .44], [.52, .1, .46], [.45, .2, .4]]) g.add(sph(.07, ball, x - .02, y, z + .1, 1, 1, 1, 2));
  if (TIER.v >= 2) banner(g, -.68, .68, .9, clothT(), TIER.v >= 3);
}

/* Laboratory: stone workshop with a glass dome of bubbling potion */
export function buildLab(g) {
  tileBase(g, 2); tufts(g, 2, 30, (x, z) => Math.abs(x) < .8 && Math.abs(z) < .8);
  const st = stoneT(), trim = trimT(), wood = M.beam('#6e4120');
  g.add(box(1.36, .16, 1.24, M.stone(tierPick('#8f877b', '#7f8a98', '#d8d0c0')), -.05, .08, -.05, .03));
  g.add(box(1.16, .55, 1.04, st, -.05, .43, -.05, .02));
  g.add(box(1.24, .08, 1.12, trim, -.05, .74, -.05, .02));
  // door and window
  g.add(box(.3, .42, .04, M.wood('#6e4120', 1), -.25, .37, .48, .01)); g.add(sph(.022, M.gold(), -.15, .38, .51));
  g.add(box(.04, .22, .28, M.std({ color: '#3b6d8a', emissive: '#6fd6ff', emissiveIntensity: .35, roughness: .2 }), .54, .46, .05, .005));
  // dome with potion
  const liq = tierPick('#a24cf0', '#3fa8ff', '#ffc02a');
  const potion = new THREE.Mesh(new THREE.SphereGeometry(.4, 32, 16, 0, Math.PI * 2, Math.PI / 2.2, Math.PI / 2), glow(liq, 1.3)); potion.position.set(-.05, .8, -.05); potion.rotation.x = Math.PI; g.add(potion);
  const top = new THREE.Mesh(new THREE.CircleGeometry(.37, 32), glow(liq, 1.6)); top.rotation.x = -Math.PI / 2; top.position.set(-.05, .96, -.05); g.add(top);
  for (let i = 0; i < 9; i++) g.add(sph(.025 + rand() * .03, glow('#ffffff', 1.2), -.05 + (rand() - .5) * .5, .98 + rand() * .2, -.05 + (rand() - .5) * .5));
  const glass = new THREE.Mesh(new THREE.SphereGeometry(.44, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#dff4ff', transparent: true, opacity: .32, roughness: .05, metalness: 0, clearcoat: 1 })); glass.position.set(-.05, .78, -.05); g.add(glass);
  g.add(ring(.44, .03, trim, -.05, .79, -.05)); g.add(cyl(.05, .05, .1, trim, -.05, 1.25, -.05, 10)); g.add(sph(.06, glow(liq, 2), -.05, 1.33, -.05));
  // copper pipes and chimney
  const cop = M.std({ color: '#c8743a', metalness: .8, roughness: .35 });
  const p1 = cyl(.035, .035, .6, cop, .45, .55, -.45, 10); g.add(p1); const p2 = cyl(.035, .035, .45, cop, .25, .86, -.45, 10); p2.rotation.z = Math.PI / 2; g.add(p2);
  g.add(box(.18, .5, .18, st, -.5, .95, -.42, .02)); g.add(box(.22, .05, .22, trim, -.5, 1.21, -.42, .01));
  // table with flasks
  g.add(box(.36, .04, .2, M.wood('#b07842', 2), .55, .32, .55, .01)); for (const [a, b] of [[-.15, -.07], [.15, -.07], [-.15, .07], [.15, .07]]) g.add(box(.03, .3, .03, wood, .55 + a, .16, .55 + b, .005));
  for (const [x, c] of [[-.1, '#7be07b'], [0, liq], [.11, '#ff6f91']]) { g.add(sph(.05, glow(c, .9), .55 + x, .39, .55)); g.add(cyl(.015, .015, .06, M.std({ color: '#dff4ff', transparent: true, opacity: .6 }), .55 + x, .46, .55, 8)); }
  if (TIER.v >= 2) banner(g, .7, -.72, 1.1, clothT(), TIER.v >= 3);
}

/* Spell factory: round tower with a cauldron and a floating crystal */
export function buildSpf(g) {
  tileBase(g, 2); tufts(g, 2, 30, (x, z) => Math.abs(x) < .8 && Math.abs(z) < .8);
  const st = stoneT(), trim = trimT(), col = tierPick('#7d3fc9', '#2f6fd6', '#c9392b');
  g.add(cyl(.62, .66, .16, M.stone(tierPick('#8f877b', '#7f8a98', '#d8d0c0')), -.15, .08, -.15, 28));
  g.add(cyl(.46, .5, .8, st, -.15, .55, -.15, 24));
  g.add(cyl(.52, .52, .08, trim, -.15, .97, -.15, 24));
  const roof = cone(.6, .62, M.std({ map: T.tiles(col), roughness: .7 }), -.15, 1.32, -.15, 24); g.add(roof);
  g.add(cyl(.02, .02, .3, trim, -.15, 1.75, -.15, 8));
  const cry = new THREE.Mesh(new THREE.OctahedronGeometry(.12, 0), glow(tierPick('#c88cff', '#7fd8ff', '#ffd34d'), 2.4)); cry.position.set(-.15, 1.98, -.15); cry.scale.set(1, 1.6, 1); g.add(cry);
  // door + windows
  g.add(box(.26, .4, .06, M.wood('#5a3519', 1), -.15 + .0, .38, .33, .01)); g.add(cyl(.13, .13, .06, M.wood('#5a3519', 1), -.15, .58, .33, 16).rotateX(Math.PI / 2));
  for (const a of [.6, -.9]) g.add(box(.05, .16, .1, glow('#ffd36b', 1.2), -.15 + Math.cos(a) * .48, .72, -.15 + Math.sin(a) * .48, .01).rotateY(-a));
  // cauldron
  const pot = M.std({ color: '#26262c', metalness: .5, roughness: .5 });
  const c = new THREE.Mesh(new THREE.SphereGeometry(.24, 24, 16, 0, Math.PI * 2, Math.PI / 2.6, Math.PI / 1.6), pot); c.position.set(.5, .32, .5); c.castShadow = true; g.add(c);
  g.add(ring(.22, .03, trim, .5, .41, .5, 24));
  const liq = new THREE.Mesh(new THREE.CircleGeometry(.2, 24), glow(tierPick('#7be07b', '#9fe8ff', '#ff8a1e'), 1.8)); liq.rotation.x = -Math.PI / 2; liq.position.set(.5, .42, .5); g.add(liq);
  for (let i = 0; i < 5; i++) g.add(sph(.025 + rand() * .025, glow('#eaffea', 1.2), .5 + (rand() - .5) * .25, .45 + rand() * .15, .5 + (rand() - .5) * .25));
  for (const [x, z] of [[.36, .36], [.64, .36], [.5, .66]]) g.add(cyl(.025, .025, .14, pot, x, .07, z, 6));
  flame(g, .5, .02, .5, .55);
  if (TIER.v >= 2) banner(g, .7, -.7, 1.0, col, TIER.v >= 3);
  if (TIER.v >= 3) for (const a of [0, 2.1, 4.2]) g.add(sph(.05, glow('#ffd34d', 2.4), -.15 + Math.cos(a) * .7, 1.5, -.15 + Math.sin(a) * .7));
}

/* traps */
export function buildBomb(g) {
  tileBase(g, 1); tufts(g, 1, 10, (x, z) => Math.hypot(x, z) < .3);
  const ball = M.std({ color: '#222329', metalness: .4, roughness: .45 });
  g.add(sph(.24, ball, 0, .22, 0, 1, 1, 1, 3)); g.add(cyl(.07, .08, .08, M.iron(), .08, .44, -.04, 12));
  const fuse = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(.08, .47, -.04), new THREE.Vector3(.14, .58, -.02), new THREE.Vector3(.22, .6, .04)]), 12, .015, 6), M.std({ color: '#c8b27a' })); g.add(fuse);
  g.add(sph(.04, glow('#ffb02a', 3), .22, .6, .04)); g.add(sph(.06, M.std({ color: '#ffffff', transparent: true, opacity: .8 }), -.08, .32, .14));
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.add(sph(.05, M.std({ color: '#7a5a3a', flatShading: true }), Math.cos(a) * .3, .04, Math.sin(a) * .3, 1.2, .6, 1, 0)); }
}
export function buildSpring(g) {
  tileBase(g, 1);
  const steel = M.std({ color: '#c9ced6', metalness: .75, roughness: .3 });
  g.add(box(.62, .05, .62, M.wood('#8a5a2b', 3), 0, .04, 0, .02));
  const coil = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => new THREE.Vector3(Math.cos(i * .63) * .17, .08 + i * .0045, Math.sin(i * .63) * .17))), 200, .022, 8), steel); coil.castShadow = true; g.add(coil);
  g.add(box(.5, .04, .5, M.iron(), 0, .37, 0, .02)); g.add(box(.3, .02, .3, M.std({ color: '#d8392b' }), 0, .4, 0, .01));
  for (const [x, z] of [[.26, .26], [-.26, .26], [.26, -.26], [-.26, -.26]]) g.add(sph(.025, M.gold(), x, .075, z));
}
/* a heap of gems for the reward screens */
export function buildGems(g) {
  shadowGround(g, 1);
  const cols = ['#2fcf7f', '#1fb56a', '#5ff0a8', '#2fcf7f', '#8a6cf0'];
  for (let i = 0; i < 44; i++) { const r = Math.sqrt(rand()) * .32, a = rand() * 6.28, y = .05 + (.32 - r) * 1.05 + rand() * .04;
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(.09 + rand() * .05, 0), M.std({ color: cols[i % 5], metalness: .2, roughness: .15, emissive: cols[i % 5], emissiveIntensity: .25, flatShading: true }));
    m.position.set(Math.cos(a) * r, y, Math.sin(a) * r); m.rotation.set(rand() * 3, rand() * 3, rand() * 3); m.scale.y = 1.3; m.castShadow = true; g.add(m); }
  const big = new THREE.Mesh(new THREE.OctahedronGeometry(.17, 0), M.std({ color: '#2fcf7f', roughness: .1, emissive: '#2fcf7f', emissiveIntensity: .35, flatShading: true })); big.position.set(0, .42, 0); big.scale.y = 1.4; big.castShadow = true; g.add(big);
}
/* obstacles that grow in the village (v10: organic shapes from nature.js) */
import { oak, pine, bush, rock } from './nature.js';
export function buildOak(g) { shadowGround(g, 2); const t = oak(1.05); g.add(t); tufts(g, 1.5, 14, (x, z) => Math.hypot(x, z) < .3); for (let i = 0; i < 4; i++) { const r = rock(.06 + rand() * .05, .7, false); r.position.x = (rand() - .5) * 1.3; r.position.z = .3 + rand() * .5; g.add(r); } }
export function buildPine(g) { shadowGround(g, 1); g.add(pine(1)); tufts(g, .8, 5, (x, z) => Math.hypot(x, z) < .15); }
export function buildBush(g) { shadowGround(g, 1); g.add(bush(1)); }
export function buildRock(g) { shadowGround(g, 2); const a = rock(.62, .72); a.position.x = -.12; a.position.z = -.08; g.add(a); const b = rock(.3, .8); b.position.x = .5; b.position.z = .38; g.add(b); const c = rock(.2, .8); c.position.x = -.5; c.position.z = .45; g.add(c); tufts(g, 1.7, 16, (x, z) => Math.hypot(x + .1, z + .05) < .65); }
export function buildStone(g) { shadowGround(g, 1); const a = rock(.3, .72); g.add(a); const b = rock(.13, .8); b.position.x = .24; b.position.z = .22; g.add(b); tufts(g, .85, 6, (x, z) => Math.hypot(x, z) < .32); }

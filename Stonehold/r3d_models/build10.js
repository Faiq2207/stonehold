import { THREE, M, T, box, cyl, sph, tileBase, tufts, rand, glow, shadowGround } from './lib.js';
import { rock } from './nature.js';
/* building site: dug-out dirt pad, foundation stones, stacked planks, stone blocks, wheelbarrow */
export function site(s) {
  return g => {
    const dirt = M.std({ map: T.dirt(), roughness: 1 }); dirt.map.repeat.set(s, s);
    g.add(box(s, .32, s, dirt, 0, -.2, 0, .03)); const top = box(s - .02, .06, s - .02, M.std({ color: '#a07a4c', roughness: 1, map: T.dirt() }), 0, -.02, 0, .03); g.add(top);
    const st = M.stone('#b0a898'), e = s / 2 - .22;
    for (let i = 0; i < s * 5; i++) { const t = -e + (i % (s * 5 / 4 | 0 || 1)) * (2 * e) / Math.max(1, (s * 5 / 4 | 0) - 1) * 0; }
    // foundation ring of cut stones
    const n = s * 4; for (let i = 0; i < n; i++) { const t = -e + i * (2 * e) / (n - 1); for (const [x, z] of [[t, -e], [t, e], [-e, t], [e, t]]) g.add(box(.2, .1 + rand() * .04, .2, st, x, .05, z, .03)); }
    // corner posts with string lines
    const wood = M.beam('#7a4a24'), rope = M.std({ color: '#efe2c0' });
    for (const [x, z] of [[-e, -e], [e, -e], [e, e], [-e, e]]) g.add(cyl(.025, .025, .34, wood, x, .17, z, 6));
    // plank stack
    for (let k = 0; k < 4; k++) { const p = box(.62, .045, .11, M.wood('#c99a5c', 2), .02 + (rand() - .5) * .03, .04 + k * .05, s / 2 - .42 + (k % 2) * .13, .01); p.rotation.y = (rand() - .5) * .1; g.add(p); }
    // stone blocks
    for (const [x, y, z] of [[-s / 2 + .38, .07, s / 2 - .4], [-s / 2 + .58, .07, s / 2 - .38], [-s / 2 + .48, .19, s / 2 - .39]]) g.add(box(.18, .12, .16, st, x, y, z, .02));
    // wheelbarrow
    const wb = new THREE.Group(); wb.position.set(s / 2 - .42, 0, -s / 2 + .55); wb.rotation.y = .6; g.add(wb);
    wb.add(box(.3, .1, .22, M.iron(), 0, .17, 0, .02)); wb.add(box(.26, .06, .18, M.std({ color: '#8a6a44' }), 0, .2, 0, .02));
    const wh = cyl(.06, .06, .03, M.std({ color: '#3a2a1a' }), .17, .07, 0, 12); wh.rotation.x = Math.PI / 2; wb.add(wh);
    for (const z of [-.08, .08]) { const h = box(.28, .02, .02, wood, -.2, .19, z, .005); h.rotation.z = .25; wb.add(h); }
    // little warning flags
    for (const [x, z, c] of [[-e, -e, '#e0483a'], [e, e, '#f2b632']]) g.add(box(.01, .08, .1, M.std({ color: c, side: THREE.DoubleSide }), x, .31, z + .05, .003));
    tufts(g, s, 8 * s, (x, z) => Math.abs(x) < s / 2 - .1 && Math.abs(z) < s / 2 - .1);
  };
}
/* scaffolding, rendered as a back half and a front half so the building can sit between them */
export function scaffold(s, part) {
  return g => {
    const h = s == 3 ? 1.45 : 1.25, e = s / 2 - .05, pole = M.beam('#9a6a35'), plank = M.wood('#c99a5c', 1), rope = M.std({ color: '#efe2c0' });
    const front = (x, z) => x + z > -.01; // nearer the camera
    const want = (x, z) => part == 'f' ? front(x, z) : !front(x, z);
    const posts = []; const n = s + 1; for (let i = 0; i < n; i++) { const t = -e + i * 2 * e / (n - 1); posts.push([t, -e], [t, e], [-e, t], [e, t]); }
    const seen = new Set(); for (const [x, z] of posts) { const k = x.toFixed(2) + ',' + z.toFixed(2); if (seen.has(k)) continue; seen.add(k); if (want(x, z)) g.add(cyl(.028, .032, h, pole, x, h / 2, z, 6)); }
    for (const lv of [h * .45, h * .9]) for (const [a, b, c, d] of [[-e, -e, e, -e], [e, -e, e, e], [e, e, -e, e], [-e, e, -e, -e]]) {
      const mx = (a + c) / 2, mz = (b + d) / 2; if (!want(mx, mz)) continue;
      const L = Math.hypot(c - a, d - b), pl = box(L, .03, .14, plank, mx + (mz == e ? 0 : 0), lv, mz, .008); pl.rotation.y = Math.atan2(-(d - b), c - a); g.add(pl);
      const rl = box(L, .025, .025, pole, mx, lv + .22, mz, .005); rl.rotation.y = pl.rotation.y; g.add(rl);
    }
  };
}
/* the builder: an original stocky worker with a beard, hard hat, overalls and a hammer */
export function builder(frame) {
  return g => {
    const skin = M.std({ color: '#f0c49a', roughness: .7 }), over = M.std({ color: '#8a5a2b', roughness: .7 }), shirt = M.std({ map: T.cloth('#6d8a3a'), roughness: .9 }), beard = M.std({ color: '#8a8378', roughness: 1 }), boot = M.std({ color: '#4a2e18', roughness: .8 }), hat = M.std({ color: '#f28a1e', roughness: .35, metalness: .1 }), iron = M.std({ color: '#9aa0a8', metalness: .7, roughness: .35 }), wood = M.beam('#7a4a24');
    const S = 1;
    // boots and legs
    for (const x of [-.11, .11]) { g.add(box(.13, .08, .2, boot, x, .04, .03, .03)); g.add(box(.12, .22, .13, over, x, .19, 0, .04)); }
    // round body: shirt with overalls bib
    const body = sph(.24, shirt, 0, .5, 0, 1, 1.05, .9, 3); g.add(body);
    const bib = sph(.245, over, 0, .44, .01, 1, .8, .92, 3); g.add(bib); g.add(box(.2, .16, .04, over, 0, .58, .19, .02));
    for (const x of [-.08, .08]) g.add(cyl(.012, .012, .3, M.std({ color: '#5a3519' }), x, .74, .12, 6));
    g.add(box(.5, .05, .28, M.std({ color: '#6b4423' }), 0, .36, 0, .02)); // tool belt
    g.add(box(.08, .1, .06, M.std({ color: '#8a5a2b' }), .18, .32, .14, .01));
    // head
    g.add(sph(.17, skin, 0, .86, .02, 1, 1, 1, 3));
    g.add(sph(.045, M.std({ color: '#e89a7a' }), 0, .85, .18)); // nose
    for (const x of [-.06, .06]) { g.add(sph(.022, M.std({ color: '#ffffff' }), x, .9, .155)); g.add(sph(.012, M.std({ color: '#2b1a10' }), x, .9, .172)); }
    const bd = sph(.17, beard, 0, .72, .08, 1.15, 1.25, .85, 2); g.add(bd); g.add(sph(.09, beard, 0, .56, .14, 1, 1.2, .8, 2));
    g.add(sph(.05, beard, -.05, .82, .16, 1.4, .7, 1, 2)); g.add(sph(.05, beard, .05, .82, .16, 1.4, .7, 1, 2)); // moustache
    for (const x of [-.07, .07]) g.add(box(.07, .025, .02, beard, x, .95, .16, .008)); // bushy brows
    // hard hat
    const hh = new THREE.Mesh(new THREE.SphereGeometry(.185, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), hat); hh.position.set(0, .93, .01); hh.castShadow = true; g.add(hh);
    g.add(cyl(.23, .23, .025, hat, 0, .935, .03, 24)); g.add(box(.04, .03, .34, hat, 0, 1.05, .01, .01));
    // arms
    const armL = new THREE.Group(); armL.position.set(-.25, .62, 0); armL.rotation.z = .35; g.add(armL); armL.add(box(.1, .26, .1, shirt, 0, -.12, 0, .04)); armL.add(sph(.06, skin, 0, -.27, 0));
    const armR = new THREE.Group(); armR.position.set(.25, .64, 0); g.add(armR);
    armR.rotation.x = frame ? -2.4 : -.6; armR.rotation.z = -.25;
    armR.add(box(.1, .26, .1, shirt, 0, -.12, 0, .04)); armR.add(sph(.06, skin, 0, -.27, 0));
    const ham = new THREE.Group(); ham.position.set(0, -.28, .02); armR.add(ham);
    ham.add(box(.035, .035, .34, wood, 0, 0, .15, .01)); ham.add(box(.07, .07, .14, iron, 0, 0, .32, .015));
  };
}

import { THREE, M, T, box, cyl, sph, tileBase, tufts, rivets, rand, tierPick } from './lib.js';

export function buildHut(g) {
  tileBase(g, 2);
  tufts(g, 2, 40, (x, z) => Math.abs(x) < .72 && Math.abs(z) < .66);
  const stone = M.stone(tierPick('#aaa294', '#9aa4b0', '#e8e2d6')), wall = tierPick(M.wood('#c48a4e', 7), M.stone('#b7aa98'), M.stone('#f1ebdf')), beam = M.beam('#6e4120'), iron = M.iron(), dark = M.beam('#5a3519');
  // stone foundation
  g.add(box(1.36, .2, 1.24, stone, -.05, .1, -.06, .04));
  // log walls
  const W = 1.2, D = 1.08, H = .72, cx = -.05, cz = -.06, y0 = .2;
  g.add(box(W, H, D, wall, cx, y0 + H / 2, cz, .01));
  // corner posts with iron caps
  for (const [px, pz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    g.add(box(.13, H + .08, .13, beam, cx + px * W / 2, y0 + H / 2 + .02, cz + pz * D / 2, .02));
    g.add(box(.16, .07, .16, iron, cx + px * W / 2, y0 + .06, cz + pz * D / 2, .01));
    g.add(box(.16, .07, .16, iron, cx + px * W / 2, y0 + H - .02, cz + pz * D / 2, .01));
  }
  // mid beams
  g.add(box(W, .08, .06, beam, cx, y0 + H * .55, cz + D / 2 + .02, .01));
  g.add(box(.06, .08, D, beam, cx + W / 2 + .02, y0 + H * .55, cz, .01));
  // door (front-left face +z)
  const door = new THREE.Group(); door.position.set(cx - .12, y0, cz + D / 2 + .035); g.add(door);
  door.add(box(.36, .5, .04, M.wood('#7a4622', 1).clone(), 0, .25, 0, .01));
  door.children[0].material.map = T.planks('#7a4622', 1); door.children[0].material.map.rotation = Math.PI / 2;
  door.add(box(.44, .07, .06, beam, 0, .53, .01, .01));
  door.add(box(.07, .54, .06, beam, -.21, .27, .01, .01)); door.add(box(.07, .54, .06, beam, .21, .27, .01, .01));
  for (const y of [.12, .38]) door.add(box(.34, .035, .02, iron, 0, y, .03, .005));
  door.add(sph(.025, M.gold(), .12, .25, .04));
  // lantern by door
  const lan = new THREE.Group(); lan.position.set(cx + .18, y0 + .5, cz + D / 2 + .08); g.add(lan);
  lan.add(box(.07, .1, .07, iron, 0, 0, 0, .01)); lan.add(box(.05, .07, .05, M.std({ color: '#ffd36b', emissive: '#ffb02a', emissiveIntensity: 1.2 }), 0, 0, 0, .005));
  // window (front-right face +x)
  const win = new THREE.Group(); win.position.set(cx + W / 2 + .03, y0 + .4, cz + .12); g.add(win);
  win.add(box(.04, .26, .3, M.std({ color: '#2d3f5a', roughness: .2, metalness: .3 }), 0, 0, 0, .005));
  win.add(box(.06, .04, .36, beam, 0, .15, 0, .01)); win.add(box(.06, .04, .36, beam, 0, -.15, 0, .01));
  win.add(box(.06, .3, .035, beam, 0, 0, 0, .005)); win.add(box(.06, .035, .3, beam, 0, 0, 0, .005));
  win.add(box(.03, .28, .13, M.wood('#4f7fa8', 1), .02, 0, .25, .01)); win.add(box(.03, .28, .13, M.wood('#4f7fa8', 1), .02, 0, -.25, .01));
  // flower box under window
  win.add(box(.1, .07, .34, beam, .03, -.2, 0, .01));
  for (let i = 0; i < 5; i++) win.add(sph(.03, M.std({ color: i % 2 ? '#ff6f91' : '#ffd34d' }), .06, -.15, -.13 + i * .065));
  // roof: gable, ridge along x
  const rH = .5, ov = .12, rw = W + ov * 2 + .06, rd = D / 2 + ov, roofY = y0 + H;
  const slope = Math.atan2(rH, rd), len = Math.hypot(rH, rd) + .04;
  const tileM = M.std({ map: T.tiles(tierPick('#e07a2e', '#2f6fd6', '#7d3fc9')), roughness: .7 });
  const tileM2 = M.std({ map: T.tiles(tierPick('#c9601f', '#2458b0', '#6330a8')), roughness: .7 });
  for (const sgn of [1, -1]) {
    const side = new THREE.Group(); side.position.set(cx, roofY + rH / 2, cz + sgn * rd / 2); side.rotation.x = sgn * slope; g.add(side);
    side.add(box(rw, .05, len, beam, 0, -.03, 0, .01));
    // curved clay tile rows
    const rows = 6;
    for (let r = 0; r < rows; r++) {
      const zz = -len / 2 + (r + .5) * len / rows;
      for (let c = 0; c < 9; c++) {
        const t = new THREE.Mesh(new THREE.CylinderGeometry(.07, .075, len / rows + .03, 10, 1, true, Math.PI / 2, Math.PI), (c + r) % 3 ? tileM : tileM2);
        t.material.side = THREE.DoubleSide; t.rotation.x = Math.PI / 2; t.rotation.y = 0;
        t.position.set(-rw / 2 + .07 + c * (rw - .14) / 8, .0, zz); t.castShadow = t.receiveShadow = true; side.add(t);
      }
    }
  }
  // ridge cap
  const ridge = cyl(.07, .07, rw + .04, tileM2, cx, roofY + rH + .03, cz, 12); ridge.rotation.z = Math.PI / 2; g.add(ridge);
  // gable triangles
  const shp = new THREE.Shape(); shp.moveTo(-D / 2 - .02, 0); shp.lineTo(D / 2 + .02, 0); shp.lineTo(0, rH); shp.closePath();
  const gm = M.wood('#b98250', 5);
  for (const sgn of [1, -1]) { const tri = new THREE.Mesh(new THREE.ExtrudeGeometry(shp, { depth: .05, bevelEnabled: false }), gm); tri.rotation.y = Math.PI / 2; tri.position.set(cx + sgn * (W / 2 - .02) - .025, roofY, cz); tri.castShadow = tri.receiveShadow = true; g.add(tri); }
  // gable emblem: hammer shield on +x gable
  const em = new THREE.Group(); em.position.set(cx + W / 2 + .05, roofY + .17, cz); g.add(em);
  const sh = cyl(.12, .12, .04, M.std({ color: '#2f6fd6' }), 0, 0, 0, 24); sh.rotation.z = Math.PI / 2; em.add(sh);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.12, .02, 8, 24), M.gold()); rim.rotation.y = Math.PI / 2; em.add(rim);
  const hh = box(.02, .16, .03, M.beam('#8a5a2b'), .03, -.01, 0, .005); hh.rotation.x = .6; em.add(hh);
  const hd = box(.03, .05, .1, M.std({ color: '#c9ced6', metalness: .6, roughness: .35 }), .035, .05, -.04, .01); hd.rotation.x = .6; em.add(hd);
  // chimney
  g.add(box(.2, .5, .2, stone, cx - .32, roofY + .42, cz - .22, .02));
  g.add(box(.26, .06, .26, M.std({ color: '#6b655c' }), cx - .32, roofY + .69, cz - .22, .02));
  // workbench on +x side front
  const wb = new THREE.Group(); wb.position.set(.78, 0, .55); wb.rotation.y = -Math.PI / 2; g.add(wb);
  wb.add(box(.5, .05, .24, M.wood('#b07842', 2), 0, .26, 0, .01));
  for (const [a, b] of [[-.21, -.09], [.21, -.09], [-.21, .09], [.21, .09]]) wb.add(box(.05, .25, .05, beam, a, .13, b, .01));
  const saw = box(.26, .07, .01, M.std({ color: '#d8dde3', metalness: .7, roughness: .3 }), -.06, .31, .02, .005); saw.rotation.z = .1; wb.add(saw); wb.add(box(.06, .07, .03, beam, .1, .32, .02, .01));
  const ham = new THREE.Group(); ham.position.set(.15, .3, -.05); ham.rotation.y = .7; wb.add(ham); ham.add(box(.18, .025, .025, M.beam('#8a5a2b'), 0, 0, 0, .005)); ham.add(box(.03, .04, .08, iron, .09, .01, 0, .005));
  // plank stack front-left
  for (let i = 0; i < 4; i++) { const p = box(.12, .05, .62, M.wood(i % 2 ? '#d4a066' : '#c08a52', 1), -.86 + (i % 2) * .02 + (i > 1 ? .13 : 0), .03 + (i % 2) * .05, .5, .01); g.add(p); }
  // barrel front corner
  const bar = cyl(.11, .1, .26, M.wood('#9a6634', 1), .55, .13, .85, 16); g.add(bar);
  for (const y of [.05, .21]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.108, .012, 6, 20), iron); r.rotation.x = Math.PI / 2; r.position.set(.55, y, .85); g.add(r); }
  // axe in a stump
  g.add(cyl(.12, .13, .14, M.wood('#8a5a2b', 1), -.75, .07, -.7, 14));
  const ax = box(.02, .22, .02, M.beam('#8a5a2b'), -.73, .23, -.7, .005); ax.rotation.z = -.4; g.add(ax);
}

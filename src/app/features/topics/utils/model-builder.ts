import * as THREE from 'three';
type Col = (k: string) => string;
const M = (c: string, o = 1, r = 0.4, m = 0.05) => {
  const x = new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, transparent: o < 1, opacity: o });
  x.userData['o'] = o; return x;
};
const mesh = (g: THREE.BufferGeometry, m: THREE.Material, k: string, x = 0, y = 0, z = 0) => {
  const a = new THREE.Mesh(g, m); a.position.set(x, y, z); a.userData['part'] = k; return a;
};
const ball = (r: number, m: THREE.Material, k: string, x = 0, y = 0, z = 0) => mesh(new THREE.SphereGeometry(r, 32, 24), m, k, x, y, z);
const box = (w: number, h: number, d: number, m: THREE.Material, k: string, x = 0, y = 0, z = 0) => mesh(new THREE.BoxGeometry(w, h, d), m, k, x, y, z);
const edge = (a: THREE.Vector3, b: THREE.Vector3, r: number, m: THREE.Material, k: string) => {
  const d = b.clone().sub(a); const c = mesh(new THREE.CylinderGeometry(r, r, d.length(), 10), m, k);
  c.position.copy(a).add(b).multiplyScalar(0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return c;
};

/** Modèles 3D construits par code. Chaque pièce porte userData.part = clé du composant. */
export function buildModel(name: string, C: Col): THREE.Group {
  const g = new THREE.Group();
  switch (name) {
    case 'cell': {
      g.add(ball(1.75, M(C('membrane'), 0.25, 0.2), 'membrane'));
      g.add(ball(0.65, M(C('nucleus'), 0.85), 'nucleus', 0.15, 0.1, 0)); g.add(ball(0.2, M(C('nucleolus')), 'nucleolus', 0.3, 0.2, 0.45));
      [[-0.9, 0.7, 0.5], [0.9, -0.6, 0.7], [-0.7, -0.9, -0.3]].forEach(([x, y, z], i) => { const m = ball(0.3, M(C('mito')), 'mito', x, y, z); m.scale.set(1.8, 0.9, 0.9); m.rotation.z = i; g.add(m); });
      [0, 1, 2].forEach(i => { const t = mesh(new THREE.TorusGeometry(0.95, 0.07, 10, 48, Math.PI * 1.2), M(C('er')), 'er', 0.15, 0.1, 0); t.rotation.set(i * 0.9, i * 1.1, i * 0.5); g.add(t); });
      for (let i = 0; i < 4; i++) { const d = mesh(new THREE.CylinderGeometry(0.5 - i * 0.04, 0.5 - i * 0.04, 0.06, 24), M(C('golgi')), 'golgi', -0.8, -0.55 + i * 0.15, 0.7); d.rotation.set(0.6, 0, 0.4); g.add(d); }
      [[0.9, 0.9, 0.3], [1.1, 0.1, -0.5], [-1, 0.1, -0.8], [0.2, -1.1, -0.6]].forEach(([x, y, z]) => g.add(ball(0.14, M(C('lyso')), 'lyso', x, y, z)));
      break; }
    case 'mito': {
      const o = ball(1, M(C('outer'), 0.3, 0.2), 'outer'); o.scale.set(2.1, 1.05, 1.05); g.add(o);
      const i = ball(1, M(C('inner'), 0.45, 0.3), 'inner'); i.scale.set(1.85, 0.85, 0.85); g.add(i);
      const m = ball(1, M(C('matrix'), 0.75, 0.5), 'matrix'); m.scale.set(1.6, 0.62, 0.62); g.add(m);
      for (let k = 0; k < 6; k++) { const d = mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.07, 28), M(C('cristae')), 'cristae', -1.1 + k * 0.44, 0, 0); d.rotation.z = Math.PI / 2; d.scale.set(1, 1, 0.9); g.add(d); }
      [[0.3, 0.12, 0.15], [-0.5, -0.1, 0.1]].forEach(([x, y, z]) => { const t = mesh(new THREE.TorusGeometry(0.2, 0.045, 8, 24), M(C('mtdna')), 'mtdna', x, y, z); t.rotation.x = 1; g.add(t); });
      g.rotation.z = 0.2; break; }
    case 'dna': {
      const N = 24; let a1: THREE.Vector3 | null = null, a2: THREE.Vector3 | null = null;
      for (let i = 0; i < N; i++) {
        const y = (i - N / 2) * 0.2, a = i * 0.55, p1 = new THREE.Vector3(Math.cos(a) * 0.8, y, Math.sin(a) * 0.8), p2 = new THREE.Vector3(-p1.x, y, -p1.z);
        g.add(ball(0.14, M(C('strand1')), 'strand1', p1.x, p1.y, p1.z)); g.add(ball(0.14, M(C('strand2')), 'strand2', p2.x, p2.y, p2.z));
        if (a1 && a2) { g.add(edge(a1, p1, 0.05, M(C('strand1')), 'strand1')); g.add(edge(a2, p2, 0.05, M(C('strand2')), 'strand2')); }
        const t = i % 3 === 1 ? 'gc' : 'at'; g.add(edge(p1, p2, 0.045, M(C(t)), t)); a1 = p1; a2 = p2;
      }
      g.scale.setScalar(0.8); g.rotation.z = 0.25; break; }
    case 'cpu': {
      g.add(box(2.6, 0.14, 2.6, M(C('substrate'), 1, 0.6), 'substrate')); g.add(box(1, 0.1, 1, M(C('die'), 1, 0.25), 'die', 0, 0.12, 0));
      g.add(box(1.7, 0.16, 1.7, M(C('ihs'), 0.55, 0.2, 0.4), 'ihs', 0, 0.2, 0));
      const gold = M(C('pins'), 1, 0.3);
      for (let i = 0; i < 14; i++) for (let j = 0; j < 14; j++) if (Math.abs(i - 6.5) > 3.3 || Math.abs(j - 6.5) > 3.3) g.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 8), gold, 'pins', -1.15 + i * 0.177, -0.09, -1.15 + j * 0.177));
      g.add(mesh(new THREE.ConeGeometry(0.16, 0.2, 3), M(C('mark')), 'mark', -1.1, 0.12, -1.1)); g.rotation.x = 0.7; break; }
    case 'ram': {
      g.add(box(4, 0.8, 0.08, M(C('pcb'), 1, 0.5), 'pcb'));
      for (let i = 0; i < 8; i++) g.add(box(0.38, 0.34, 0.06, M(C('chips'), 1, 0.3), 'chips', -1.5 + i * 0.43, -0.02, 0.07));
      g.add(box(3.9, 0.12, 0.085, M(C('contacts'), 1, 0.3), 'contacts', 0, -0.34, 0)); g.add(box(4, 0.16, 0.12, M(C('heatsink'), 1, 0.25, 0.5), 'heatsink', 0, 0.3, 0.02));
      g.add(box(0.1, 0.14, 0.09, M(C('notch')), 'notch', 0.3, -0.34, 0)); g.rotation.set(0.25, -0.5, 0.1); break; }
    case 'mobo': {
      g.add(box(3.4, 0.1, 3.4, M(C('pcb'), 1, 0.55), 'pcb')); g.add(box(0.9, 0.12, 0.9, M(C('socket'), 1, 0.25, 0.4), 'socket', -0.4, 0.1, -0.5));
      [0.85, 1.1, 1.35, 1.6].forEach(x => g.add(box(0.1, 0.14, 1.6, M(C('ram'), 1, 0.4), 'ram', x, 0.1, -0.4)));
      g.add(box(2.2, 0.12, 0.2, M(C('pcie'), 1, 0.4), 'pcie', -0.3, 0.1, 1.1)); g.add(box(0.7, 0.25, 0.6, M(C('chipset'), 1, 0.3), 'chipset', 1.2, 0.17, 1.25));
      for (let i = 0; i < 6; i++) g.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.18, 12), M(C('caps'), 1, 0.3), 'caps', -1.4 + i * 0.22, 0.14, -1.3));
      g.rotation.x = 0.8; break; }
    case 'ssd': {
      g.add(box(3.8, 0.1, 1.1, M(C('pcb'), 1, 0.5), 'pcb')); g.add(box(0.6, 0.07, 0.6, M(C('controller'), 1, 0.3), 'controller', -1.15, 0.09, 0));
      [-0.1, 1.1].forEach(x => g.add(box(0.9, 0.07, 0.8, M(C('nand'), 1, 0.3), 'nand', x, 0.09, 0))); g.add(box(0.22, 0.1, 1, M(C('connector'), 1, 0.3), 'connector', -1.95, 0, 0));
      g.rotation.set(0.6, -0.4, 0); break; }
    case 'gpu': {
      g.add(box(4, 0.55, 1.5, M(C('shroud'), 1, 0.35), 'shroud')); g.add(box(0.08, 0.9, 1.6, M(C('bracket'), 1, 0.25, 0.4), 'bracket', -2.1, 0.1, 0));
      g.add(box(2.2, 0.06, 0.15, M(C('pcie'), 1, 0.3), 'pcie', 0.3, -0.32, 0.65));
      for (let i = 0; i < 12; i++) g.add(box(0.05, 0.5, 0.12, M(C('heatsink'), 1, 0.25, 0.5), 'heatsink', -1.7 + i * 0.3, 0, 0.8));
      [-0.8, 0.8].forEach(x => { const f = new THREE.Group(); f.position.set(x, 0.3, 0); f.userData['part'] = 'fans'; const fm = M(C('fans'), 1, 0.4);
        const r = mesh(new THREE.TorusGeometry(0.55, 0.05, 8, 32), fm, 'fans'); r.rotation.x = Math.PI / 2; f.add(r); f.add(mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 20), fm, 'fans'));
        for (let k = 0; k < 3; k++) { const b = mesh(new THREE.BoxGeometry(1, 0.02, 0.18), fm, 'fans'); b.rotation.y = (k * Math.PI) / 3; f.add(b); }
        f.children.forEach(c => delete c.userData['part']); g.add(f); });
      g.rotation.set(0.9, -0.3, 0); break; }
    case 'hdd': {
      g.add(box(2.8, 0.5, 2.1, M(C('case'), 1, 0.3, 0.5), 'case')); g.add(mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.04, 48), M(C('platter'), 1, 0.08, 0.6), 'platter', -0.4, 0.27, 0));
      g.add(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 24), M(C('spindle')), 'spindle', -0.4, 0.29, 0));
      const arm = box(1.3, 0.04, 0.12, M(C('arm')), 'arm', 0.35, 0.3, 0.2); arm.rotation.y = -0.5; g.add(arm);
      g.add(box(0.1, 0.45, 1.9, M(C('pcb')), 'pcb', 1.45, 0, 0)); g.rotation.x = 0.7; break; }
  }
  return g;
}

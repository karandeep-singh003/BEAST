// A photographer's light tent, built from soft boxes and black flags, turned into reflections for every glossy thing on the site.
import * as THREE from 'three';
export function studioEnv(renderer, { tint = '#ffffff' } = {}) {
  const s = new THREE.Scene(); const t = new THREE.Color(tint);
  const room = new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), new THREE.MeshBasicMaterial({ side: THREE.BackSide, color: new THREE.Color(0.52, 0.52, 0.54).multiply(t) })); s.add(room);
  const panel = (w, h, x, y, z, i, c = '#ffffff') => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0.4, 0); s.add(m); return m; };
  panel(3.6, 9, -8.6, 1.6, 3.2, 8.5);                       // big key box, camera left
  panel(1.1, 9, 8.9, 1.2, 2.2, 9.5, '#fff7ea');             // hard strip, camera right
  panel(0.7, 9, -7.2, 1.2, -6.6, 7.5, '#f2f6ff');           // rim strips from behind
  panel(0.9, 9, 7.4, 1.2, -6.4, 8.0, '#fff4e6');
  panel(9, 4.2, 0, 5.8, -2, 3.4);                           // overhead
  panel(4.5, 1.2, 0.6, 3.9, 9.2, 2.1);                      // low front fill
  panel(2.2, 9, -5.0, 1, 8.9, 0.05, '#000'); panel(2.6, 9, 6.0, 1, 7.9, 0.06, '#000');   // flags: dark lines that draw the edges
  panel(1.4, 9, -9.7, 1, -1.8, 0.04, '#000'); panel(1.6, 9, 9.7, 1, -2.2, 0.04, '#000');
  panel(20, 20, 0, -5.9, 0.01, 0.5).rotation.set(-Math.PI / 2, 0, 0);
  const p = new THREE.PMREMGenerator(renderer), rt = p.fromScene(s, 0.012, 0.1, 60); p.dispose(); return rt.texture;
}

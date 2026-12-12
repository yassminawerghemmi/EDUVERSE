import { AfterViewInit, Component, ElementRef, EventEmitter, Input, NgZone, OnChanges, OnDestroy, Output, SimpleChanges, ViewChild } from '@angular/core';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { Topic } from '../../models/topic.model';
import { buildModel } from '../../utils/model-builder';

@Component({ selector: 'app-topic-viewer', standalone: true, templateUrl: './topic-viewer.html', styleUrl: './topic-viewer.css' })
export class TopicViewer implements AfterViewInit, OnChanges, OnDestroy {
  @Input({ required: true }) topic!: Topic;
  @Input() activePart = -1;
  @Output() partHover = new EventEmitter<number>();
  @Output() partPick = new EventEmitter<number>();
  @ViewChild('host', { static: true }) host!: ElementRef<HTMLDivElement>;
  autoRotate = true; cross = false; wire = false; labels = false; loading = true;
  private static cache = new Map<string, Promise<THREE.Object3D>>();
  private renderer?: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(40, 1.6, 0.1, 100);
  private main = new THREE.Group();
  private wrap?: THREE.Object3D;
  private centers: THREE.Vector3[] = []; private partObjs: THREE.Object3D[][] = [];
  private planesLocal: THREE.Plane[] = []; private planes: THREE.Plane[] = [];
  private raf = 0; private drag = false; private px = 0; private py = 0; private ro?: ResizeObserver;
  constructor(private zone: NgZone) {}

  ngAfterViewInit() {
    this.zone.runOutsideAngular(() => {
      const el = this.host.nativeElement;
      const r = (this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }));
      r.localClippingEnabled = true; r.setPixelRatio(Math.min(devicePixelRatio, 2)); el.appendChild(r.domElement);
      this.camera.position.set(0, 0.3, 7.5); this.camera.lookAt(0, 0, 0);
      this.scene.add(new THREE.AmbientLight(0xffffff, 0.9));
      const d = new THREE.DirectionalLight(0xffffff, 1.5); d.position.set(3, 5, 6); this.scene.add(d);
      const p = new THREE.PointLight(0x88ccff, 8, 30); p.position.set(-4, 2, 4); this.scene.add(p);
      const cv = document.createElement('canvas'); cv.width = cv.height = 128; const cx = cv.getContext('2d')!;
      const gr = cx.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(90,110,140,.35)'); gr.addColorStop(1, 'rgba(90,110,140,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 128, 128);
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
      sh.rotation.x = -Math.PI / 2; sh.position.y = -2.5; this.scene.add(sh, this.main);
      el.addEventListener('pointerdown', e => { this.drag = true; this.px = e.clientX; this.py = e.clientY; });
      window.addEventListener('pointerup', () => (this.drag = false));
      el.addEventListener('pointermove', e => {
        if (!this.drag) return;
        this.main.rotation.y += (e.clientX - this.px) * 0.01; this.main.rotation.x = Math.max(-1, Math.min(1, this.main.rotation.x + (e.clientY - this.py) * 0.01));
        this.px = e.clientX; this.py = e.clientY;
      });
      el.addEventListener('wheel', e => { e.preventDefault(); this.zoom(e.deltaY * 0.01); }, { passive: false });
      this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(el);
      this.rebuild();
      const loop = () => {
        this.raf = requestAnimationFrame(loop);
        if (this.autoRotate && !this.drag) this.main.rotation.y += 0.005;
        if (this.wrap) { this.wrap.updateWorldMatrix(true, false); this.planesLocal.forEach((pl, i) => this.planes[i].copy(pl).applyMatrix4(this.wrap!.matrixWorld)); }
        r.render(this.scene, this.camera); this.updateSpots();
      };
      loop();
    });
  }
  ngOnChanges(ch: SimpleChanges) {
    if (ch['topic'] && this.renderer) this.rebuild();
    if (ch['activePart']) this.highlight();
  }
  ngOnDestroy() { cancelAnimationFrame(this.raf); this.ro?.disconnect(); this.renderer?.dispose(); }

  private resize() {
    const el = this.host.nativeElement, w = el.clientWidth || 1, h = el.clientHeight || 1;
    this.renderer?.setSize(w, h); this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }
  private col(k: string) { return this.topic.parts.find(p => p.key === k)?.color ?? '#999999'; }
  private rebuild() {
    this.main.clear(); this.centers = []; this.partObjs = []; this.planesLocal = []; this.planes = []; this.wrap = undefined;
    this.main.rotation.set(0.1, 0.3, 0); this.zone.run(() => (this.loading = true));
    const t = this.topic;
    if (t.glb) { this.loadReal(t); return; }
    const g = buildModel(t.model ?? '', k => this.col(k));
    this.collect(g, t); this.main.add(g); this.done();
  }
  private done() { this.apply(); this.highlight(); this.zone.run(() => (this.loading = false)); }

  /** Regroupe les pièces par composant et calcule le centre de chacun (pour placer les points). */
  private collect(root: THREE.Object3D, t: Topic, region?: THREE.Box3) {
    root.updateMatrixWorld(true);
    const by = new Map<string, THREE.Object3D[]>();
    root.traverse(o => { const k = o.userData['part'] as string | undefined; if (k) { if (!by.has(k)) by.set(k, []); by.get(k)!.push(o); } });
    this.centers = []; this.partObjs = [];
    t.parts.forEach((p, i) => {
      const objs = by.get(p.key) ?? []; this.partObjs[i] = objs;
      const b = new THREE.Box3(); objs.forEach(o => b.expandByObject(o)); if (region) b.intersect(region);
      const c = b.isEmpty() ? new THREE.Vector3() : b.getCenter(new THREE.Vector3());
      const sp = c.length() > 0 ? 0.35 : 0;
      if (this.centers.some(o => o.distanceTo(c) < sp)) c.add(new THREE.Vector3(0.3 * ((i % 3) - 1), 0.3 * (((i >> 1) % 3) - 1), 0.25));
      this.centers[i] = c;
    });
  }
  private static load(url: string) {
    if (!TopicViewer.cache.has(url)) {
      const l = new GLTFLoader(); l.setMeshoptDecoder(MeshoptDecoder);
      TopicViewer.cache.set(url, l.loadAsync(url).then(g => { g.scene.updateMatrixWorld(true); return g.scene; }));
    }
    return TopicViewer.cache.get(url)!;
  }
  /** Charge le vrai modèle 3D, assemble les composants (nœuds) en couleurs et coupe autour de l'organe. */
  private loadReal(t: Topic) {
    TopicViewer.load(t.glb!).then(scene => {
      if (this.topic.id !== t.id) return;
      const g = new THREE.Group(), byNode = new Map<string, THREE.Object3D>();
      this.planes = Array.from({ length: 6 }, () => new THREE.Plane());
      t.parts.forEach(p => (p.nodes ?? []).forEach(n => {
        const o = scene.getObjectByName(n); if (!o) return;
        const c = o.clone(true); o.updateWorldMatrix(true, false); o.matrixWorld.decompose(c.position, c.quaternion, c.scale);
        c.userData['part'] = p.key; byNode.set(n, c);
        c.traverse(m => { const me = m as THREE.Mesh; if (!me.isMesh) return;
          const mt = new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.5, metalness: 0.05, side: THREE.DoubleSide, clippingPlanes: this.planes }); mt.userData['o'] = 1; me.material = mt; });
        g.add(c);
      }));
      g.updateMatrixWorld(true);
      const region = new THREE.Box3(); (t.focus ?? []).forEach(n => { const c = byNode.get(n); if (c) region.expandByObject(c); });
      if (region.isEmpty()) region.expandByObject(g);
      region.expandByVector(region.getSize(new THREE.Vector3()).multiplyScalar(t.pad ?? 0.3));
      const rs = region.getSize(new THREE.Vector3()), ctr = region.getCenter(new THREE.Vector3()), k = 4.2 / Math.max(rs.x, rs.y, rs.z);
      this.collect(g, t, region); this.centers.forEach(c => c.sub(ctr).multiplyScalar(k));
      g.position.sub(ctr); const wrap = new THREE.Group(); wrap.add(g); wrap.scale.setScalar(k); this.main.add(wrap); this.wrap = wrap;
      const mn = region.min.clone().sub(ctr), mx = region.max.clone().sub(ctr), X = new THREE.Vector3();
      this.planesLocal = [new THREE.Plane(X.set(1, 0, 0).clone(), -mn.x), new THREE.Plane(X.set(-1, 0, 0).clone(), mx.x), new THREE.Plane(X.set(0, 1, 0).clone(), -mn.y),
        new THREE.Plane(X.set(0, -1, 0).clone(), mx.y), new THREE.Plane(X.set(0, 0, 1).clone(), -mn.z), new THREE.Plane(X.set(0, 0, -1).clone(), mx.z)];
      this.done();
    }).catch(() => this.zone.run(() => (this.loading = false)));
  }
  apply() {
    this.scene.traverse(o => {
      const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
      if (!m || m.userData['o'] === undefined) return;
      m.wireframe = this.wire; const base = m.userData['o'] as number;
      m.transparent = this.cross || base < 1; m.opacity = this.cross ? Math.min(0.4, base) : base; m.needsUpdate = true;
    });
  }
  private highlight() {
    this.partObjs.forEach((objs, i) => objs.forEach(o => o.traverse(m => {
      const mt = (m as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined; if (!mt || !mt.emissive) return;
      const on = i === this.activePart; mt.emissive.set(on ? this.topic.parts[i].color : '#000000'); mt.emissiveIntensity = on ? 0.6 : 0;
    })));
  }
  private updateSpots() {
    const el = this.host.nativeElement, w = el.clientWidth, h = el.clientHeight, els = el.querySelectorAll<HTMLElement>('.hs');
    this.centers.forEach((c, i) => {
      const e = els[i]; if (!e) return; const v = c.clone(); this.main.localToWorld(v); const front = v.z > -0.6;
      v.project(this.camera); e.style.left = ((v.x + 1) / 2) * w + 'px'; e.style.top = ((1 - v.y) / 2) * h + 'px'; e.style.opacity = this.loading ? '0' : front ? '1' : '0.45';
    });
  }
  zoom(d: number) { this.camera.position.z = Math.max(4, Math.min(12, this.camera.position.z + d)); }
  reset() { this.main.rotation.set(0.1, 0.3, 0); this.camera.position.z = 7.5; }
}

// Browser side of scripts/render-row-visuals.mjs: builds one still 3D picture in the style of the services scene.
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { createPalette } from '../../lib/services-objects';

type Lang = 'fr' | 'en';
const p = createPalette();
const ink = '#0b1424';
const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z);

function add(parent: T.Object3D, geometry: T.BufferGeometry, material: T.Material, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}
const box = (w: number, h: number, d: number, r = 0.04) => new RoundedBoxGeometry(w, h, d, 6, Math.min(r, w / 2, h / 2, d / 2) * 0.999);
const cyl = (a: number, b: number, h: number) => new T.CylinderGeometry(a, b, h, 96);
const tube = (points: T.Vector3[], r: number) => new T.TubeGeometry(new T.CatmullRomCurve3(points), 120, r, 20);

function slabGeometry(w: number, h: number, d: number, r: number) {
  const s = new T.Shape();
  const [x, y] = [w / 2, h / 2];
  s.moveTo(-x + r, -y).lineTo(x - r, -y).absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x, y - r).absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  s.lineTo(-x + r, y).absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-x, -y + r).absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  const b = Math.min(0.02, d / 3);
  const g = new T.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 5, curveSegments: 32 });
  g.translate(0, 0, -d / 2 + b);
  return g;
}

type Draw = {
  text: (value: string, x: number, y: number, size: number, options?: { color?: string; weight?: number; align?: CanvasTextAlign }) => void;
  bar: (x: number, y: number, w: number, h: number, color: string, r?: number) => void;
  ctx: CanvasRenderingContext2D;
};
/** Rounded slab with a printed face. Coordinates of the print: units of the scene, origin top left. */
function slab(parent: T.Object3D, w: number, h: number, d: number, material: T.Material, r = 0.12, print?: (d: Draw) => void) {
  const g = new T.Group();
  add(g, slabGeometry(w, h, d, r), material);
  if (print) {
    const k = 900;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(w * k);
    canvas.height = Math.round(h * k);
    const ctx = canvas.getContext('2d')!;
    ctx.scale(k, k);
    print({
      ctx,
      text(value, x, y, size, { color = ink, weight = 700, align = 'left' } = {}) {
        ctx.font = `${weight} ${size}px Manrope`;
        ctx.letterSpacing = `${-0.02 * size}px`;
        ctx.fillStyle = color;
        ctx.textAlign = align;
        ctx.textBaseline = 'middle';
        ctx.fillText(value, x, y);
      },
      bar(x, y, bw, bh, color, br = bh / 2) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(x, y, bw, bh, br);
        ctx.fill();
      },
    });
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 16;
    const face = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map, transparent: true, roughness: 0.6 }));
    face.position.z = d / 2 + 0.002;
    face.receiveShadow = true;
    g.add(face);
  }
  parent.add(g);
  return g;
}

/** Glowing link between two objects, as on the turntable. */
function link(parent: T.Object3D, points: T.Vector3[]) {
  add(parent, tube(points, 0.026), p.sky);
  const curve = new T.CatmullRomCurve3(points);
  for (const t of [0.3, 0.52, 0.74]) {
    const at = curve.getPointAt(t);
    add(parent, new T.SphereGeometry(0.062, 32, 24), p.white, at.x, at.y, at.z);
  }
}

const words = {
  fr: { q: ['Quelles commandes', 'sont en retard ?'], a: '3 commandes', order: 'Commande', late: ['1 jour', '2 jours', '4 jours'], source: 'Lu dans Odoo', product: 'Produit exemple', price: 'Prix de vente', amount: '12,50 $', portal: 'Espace client', invoices: 'Factures', invoice: 'Facture', paid: 'Payée', due: 'À payer', hours: 'Heures', progress: 'Avancement' },
  en: { q: ['Which orders', 'are late?'], a: '3 orders', order: 'Order', late: ['1 day', '2 days', '4 days'], source: 'Read in Odoo', product: 'Sample product', price: 'Sales price', amount: '$12.50', portal: 'Client portal', invoices: 'Invoices', invoice: 'Invoice', paid: 'Paid', due: 'Due', hours: 'Hours', progress: 'Progress' },
};

const builders: Record<string, (g: T.Group, w: (typeof words)[Lang]) => void> = {
  /** The assistant answers a question from Odoo. */
  assistant(g, w) {
    const s = new T.Group();
    s.rotation.set(-0.05, 0.3, 0);
    s.position.set(0, 1.42, 0);
    g.add(s);
    slab(s, 3.15, 2.42, 0.16, p.marine, 0.18, ({ bar }) => {
      bar(0.2, 0.2, 0.1, 0.1, '#6d9dff');
      bar(0.38, 0.2, 0.1, 0.1, '#2a4a80');
      bar(0.56, 0.2, 0.1, 0.1, '#2a4a80');
    });
    slab(s, 2.02, 0.74, 0.14, p.blue, 0.2, ({ text }) => {
      text(w.q[0], 0.18, 0.24, 0.178, { color: '#ffffff' });
      text(w.q[1], 0.18, 0.48, 0.178, { color: '#ffffff' });
    }).position.set(0.62, 0.62, 0.3);
    slab(s, 2.2, 1.56, 0.14, p.white, 0.2, ({ text, bar }) => {
      text(w.a, 0.2, 0.27, 0.25, { weight: 800 });
      w.late.forEach((late, i) => {
        const y = 0.6 + i * 0.235;
        bar(0.2, y - 0.045, 0.09, 0.09, '#164dce');
        text(`${w.order} 00${i + 1}`, 0.38, y, 0.142, { weight: 600 });
        text(late, 2.0, y, 0.142, { color: '#51566c', weight: 600, align: 'right' });
      });
      text(w.source, 0.2, 1.36, 0.118, { color: '#164dce' });
    }).position.set(-0.42, -0.47, 0.42);
    // Stand
    add(g, cyl(0.62, 0.66, 0.09), p.sky, 0, 0.045, -0.12);
    add(g, box(0.32, 0.5, 0.1), p.sky, 0, 0.25, -0.16);
  },

  /** The price changes in Odoo; the shelf label shows the same one. */
  etiquette(g, w) {
    const m = new T.Group();
    m.position.set(-0.82, 1.72, -0.55);
    m.rotation.set(-0.04, 0.32, 0);
    g.add(m);
    slab(m, 2.1, 1.5, 0.14, p.marine, 0.14);
    slab(m, 1.92, 1.32, 0.04, p.white, 0.08, ({ text, bar, ctx }) => {
      bar(0, 0, 1.92, 0.28, '#164dce', 0.08);
      ctx.fillRect(0, 0.14, 1.92, 0.14);
      text('Odoo', 0.14, 0.145, 0.142, { color: '#ffffff' });
      text(w.product, 0.14, 0.46, 0.135, { color: '#51566c', weight: 600 });
      text(w.price, 0.14, 0.7, 0.125, { color: '#51566c', weight: 600 });
      bar(0.12, 0.8, 1.68, 0.4, '#dfe8fb', 0.08);
      text(w.amount, 0.22, 1.01, 0.28, { weight: 800 });
    }).position.z = 0.07;
    add(g, box(0.26, 1.1, 0.1), p.sky, -0.86, 0.55, -0.66);
    add(g, cyl(0.52, 0.56, 0.09), p.sky, -0.86, 0.045, -0.6);
    // Shelf, goods and label
    const s = new T.Group();
    s.position.set(0.98, 0, 0.5);
    s.rotation.y = -0.2;
    g.add(s);
    add(s, box(1.9, 0.14, 0.95, 0.04), p.blue, 0, 0.72, 0);
    add(s, box(0.12, 0.7, 0.8, 0.04), p.blue, -0.82, 0.35, 0);
    add(s, box(0.12, 0.7, 0.8, 0.04), p.blue, 0.82, 0.35, 0);
    const goods: [number, number, number, T.Material][] = [[-0.52, 0.5, 0.72, p.white], [0.02, 0.44, 0.5, p.sky], [0.54, 0.46, 0.84, p.white]];
    for (const [x, width, height, material] of goods) {
      add(s, box(width, height, 0.42, 0.05), material, x, 0.79 + height / 2, -0.16);
      add(s, box(width + 0.008, 0.12, 0.428, 0.004), material === p.sky ? p.white : p.blue, x, 0.79 + height * 0.5, -0.16);
    }
    const label = slab(s, 1.3, 0.72, 0.09, p.white, 0.09, ({ text, bar }) => {
      bar(0.06, 0.06, 1.18, 0.6, '#0b2247', 0.05);
      text(w.product, 0.13, 0.19, 0.112, { color: '#c9d2e3', weight: 600 });
      text(w.amount, 0.13, 0.45, 0.28, { color: '#ffffff', weight: 800 });
    });
    label.position.set(0, 0.62, 0.56);
    label.rotation.x = -0.12;
    link(g, [V(0.2, 2.1, -0.35), V(0.75, 2.52, -0.2), V(1.5, 2.45, 0.05), V(1.98, 1.85, 0.4), V(1.9, 1.2, 0.85), V(1.52, 0.86, 1.14)]);
  },

  /** The client portal: invoices, hours and progress. */
  portail(g, w) {
    const s = new T.Group();
    s.rotation.set(-0.05, -0.3, 0);
    s.position.set(0, 1.42, 0);
    g.add(s);
    slab(s, 3.5, 2.45, 0.16, p.marine, 0.18, ({ text, bar }) => {
      bar(0.2, 0.17, 0.1, 0.1, '#6d9dff');
      text(w.portal, 0.4, 0.225, 0.15, { color: '#ffffff' });
    });
    slab(s, 1.72, 1.82, 0.12, p.white, 0.14, ({ text, bar }) => {
      text(w.invoices, 0.16, 0.25, 0.19, { weight: 800 });
      [w.paid, w.paid, w.due].forEach((state, i) => {
        const y = 0.66 + i * 0.4;
        const paid = i < 2;
        text(`${w.invoice} 00${i + 1}`, 0.16, y, 0.13, { weight: 600 });
        bar(1.02, y - 0.12, 0.56, 0.24, paid ? '#dfe8fb' : '#164dce');
        text(state, 1.3, y + 0.005, 0.112, { color: paid ? '#164dce' : '#ffffff', align: 'center' });
        if (i < 2) bar(0.16, y + 0.195, 1.4, 0.008, '#e0e3ec');
      });
    }).position.set(-0.7, -0.14, 0.26);
    const hours = slab(s, 1.36, 0.84, 0.12, p.white, 0.14, ({ text }) => text(w.hours, 0.15, 0.2, 0.16, { weight: 800 }));
    hours.position.set(0.94, 0.35, 0.36);
    [0.16, 0.28, 0.22, 0.38, 0.3].forEach((h, i) => add(hours, box(0.14, h, 0.12, 0.03), i === 3 ? p.blue : p.sky, -0.45 + i * 0.225, -0.33 + h / 2, 0.1));
    const progress = slab(s, 1.36, 0.84, 0.12, p.white, 0.14, ({ text, bar }) => {
      text(w.progress, 0.15, 0.2, 0.16, { weight: 800 });
      bar(0.72, 0.42, 0.48, 0.07, '#164dce');
      bar(0.72, 0.56, 0.36, 0.07, '#c9d6f2');
      bar(0.72, 0.7, 0.42, 0.07, '#c9d6f2');
    });
    progress.position.set(0.94, -0.62, 0.36);
    add(progress, new T.TorusGeometry(0.17, 0.045, 24, 96), new T.MeshStandardMaterial({ color: '#c9d6f2', roughness: 0.5 }), -0.38, -0.15, 0.09);
    const done = add(progress, new T.TorusGeometry(0.17, 0.051, 24, 96, Math.PI * 1.3), p.blue, -0.38, -0.15, 0.095);
    done.rotation.z = Math.PI / 2 - Math.PI * 1.3;
    add(g, cyl(0.62, 0.66, 0.09), p.sky, 0, 0.045, -0.12);
    add(g, box(0.32, 0.5, 0.1), p.sky, 0, 0.25, -0.16);
  },

};

const views: Record<string, { from: T.Vector3; at: T.Vector3 }> = {
  assistant: { from: V(0, 2.3, 9.4), at: V(0, 1.36, 0) },
  etiquette: { from: V(0, 2.9, 9.8), at: V(0.12, 1.24, 0) },
  portail: { from: V(0, 2.3, 9.8), at: V(0, 1.36, 0) },
};

/** Averages many renders with the lamp and the pixel grid slightly moved: soft shadows and clean edges. */
async function render(name: string, lang: Lang, width: number, height: number, samples: number) {
  await Promise.all([600, 700, 800].map((weight) => document.fonts.load(`${weight} 40px Manrope`)));
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(width, height, false);
  renderer.toneMapping = T.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene();
  scene.environment = new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.05).texture;
  scene.environmentIntensity = 0.6;
  const key = new T.DirectionalLight('#ffffff', 2);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.normalBias = 0.015;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 });
  scene.add(key);
  const floor = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ color: '#0b2a66', opacity: 0.34 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const subject = new T.Group();
  builders[name](subject, words[lang]);
  scene.add(subject);
  const camera = new T.PerspectiveCamera(22, width / height, 1, 50);
  camera.position.copy(views[name].from);
  camera.lookAt(views[name].at);
  const sum = new Float32Array(width * height * 4);
  const pixels = new Uint8Array(width * height * 4);
  const gl = renderer.getContext();
  for (let i = 0; i < samples; i += 1) {
    const a = i * 2.39996;
    const d = Math.sqrt((i + 0.5) / samples) * 1.5;
    key.position.set(-3.6 + Math.cos(a) * d, 7.5, 5 + Math.sin(a) * d);
    camera.setViewOffset(width, height, ((i * 0.754877) % 1) - 0.5, ((i * 0.56984) % 1) - 0.5, width, height);
    renderer.render(scene, camera);
    gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    for (let j = 0; j < sum.length; j += 1) sum[j] += pixels[j];
  }
  // Pale tint of the brand's sky blue behind the objects (premultiplied alpha).
  const back = [223, 232, 251];
  const out = new ImageData(width, height);
  for (let y = 0; y < height; y += 1)
    for (let x = 0; x < width; x += 1) {
      const s = ((height - 1 - y) * width + x) * 4;
      const t = (y * width + x) * 4;
      const alpha = sum[s + 3] / samples / 255;
      for (let c = 0; c < 3; c += 1) out.data[t + c] = Math.round(sum[s + c] / samples + back[c] * (1 - alpha));
      out.data[t + 3] = 255;
    }
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.getContext('2d')!.putImageData(out, 0, 0);
  renderer.dispose();
  return canvas.toDataURL('image/png');
}
Object.assign(window, { renderVisual: render });

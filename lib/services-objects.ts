import {
  BoxGeometry,
  CapsuleGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshStandardMaterial,
  Path,
  Shape,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  type BufferGeometry,
  type Material,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { ServiceId } from '@/lib/content';

/** One object of the scene: about 1.5 units across, centred on its origin, facing +z. */
export type SceneObject = { group: Group; animate?: (time: number, focus: number) => void };

const matte = (color: string, roughness = 0.42) => new MeshStandardMaterial({ color, roughness, metalness: 0 });

/** Brand palette (docs/BRAND.md), shared by every object. */
export function createPalette() {
  return {
    white: matte('#f4f6fa'),
    blue: matte('#164dce', 0.36),
    sky: matte('#6d9dff', 0.38),
    marine: matte('#0b2247', 0.5),
    table: matte('#0f2850', 0.72),
    hub: matte('#173a78', 0.8),
  };
}
export type Palette = ReturnType<typeof createPalette>;

function mesh(geometry: BufferGeometry, material: Material, x = 0, y = 0, z = 0) {
  const item = new Mesh(geometry, material);
  item.position.set(x, y, z);
  item.castShadow = true;
  item.receiveShadow = true;
  return item;
}
const box = (w: number, h: number, d: number, r = 0.04) => new RoundedBoxGeometry(w, h, d, 4, r);

/** Extrusion centred on z, with a soft edge. */
function extrude(shape: Shape, depth: number, bevel = 0.03) {
  const geometry = new ExtrudeGeometry(shape, {
    depth: depth - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 4,
    curveSegments: 28,
  });
  geometry.translate(0, 0, -depth / 2 + bevel);
  return geometry;
}

/** The three oblique bars of the CANA logo, from the geometry of public/brand/mark.svg. */
export function createMark(p: Palette) {
  const group = new Group();
  const scale = 0.062;
  const bars: [number[][], Material][] = [
    [[[2, 38], [11, 38], [20.35, 17], [11.35, 17]], p.sky],
    [[[14, 38], [23, 38], [39.03, 2], [30.03, 2]], p.white],
    [[[29.56, 30], [38.56, 30], [51.03, 2], [42.03, 2]], p.white],
  ];
  for (const [points, material] of bars) {
    const shape = new Shape(points.map(([x, y]) => new Vector2((x - 26.5) * scale, (38 - y) * scale)));
    group.add(mesh(extrude(shape, 0.5, 0.025), material));
  }
  return group;
}

/** Odoo: modules that fit together, the last one coming into place. */
function odoo(p: Palette): SceneObject {
  const group = new Group();
  const size = 0.6;
  const step = 0.63;
  const cube = box(size, size, size, 0.07);
  const half = step / 2;
  for (const [x, y, z, m] of [
    [-1, -1, 1, p.blue],
    [1, -1, 1, p.white],
    [-1, -1, -1, p.white],
    [1, -1, -1, p.blue],
    [-1, 1, -1, p.blue],
    [-1, 1, 1, p.white],
    [1, 1, -1, p.white],
  ] as [number, number, number, Material][]) {
    group.add(mesh(cube, m, x * half, y * half, z * half));
  }
  const last = mesh(cube, p.sky, half, half, half);
  group.add(last);
  group.rotation.set(0.12, -0.62, 0);
  group.scale.setScalar(0.86);
  const root = new Group();
  root.add(group);
  return {
    group: root,
    animate: (time, focus) => {
      const lift = (0.5 - 0.5 * Math.cos(time * 1.3)) ** 2 * (0.12 + 0.3 * focus);
      last.position.set(half + lift * 0.5, half + lift, half + lift * 0.5);
    },
  };
}

function roundedRect(w: number, h: number, r: number) {
  const s = new Shape();
  const [x, y] = [w / 2, h / 2];
  s.moveTo(-x + r, -y).lineTo(x - r, -y).absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x, y - r).absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  s.lineTo(-x + r, y).absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-x, -y + r).absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

/** AI on Odoo: a chat bubble whose answer is a small live chart. */
function ia(p: Palette): SceneObject {
  const group = new Group();
  const s = new Shape();
  const [x, y, r] = [0.8, 0.52, 0.24];
  s.moveTo(-0.12, -y).lineTo(x - r, -y).absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x, y - r).absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  s.lineTo(-x + r, y).absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-x, -y + r).absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  s.lineTo(-0.52, -y).lineTo(-0.56, -y - 0.34).closePath();
  group.add(mesh(extrude(s, 0.34, 0.05), p.white, 0, 0.12, 0));
  const bar = box(0.2, 1, 0.16, 0.04);
  const heights = [0.3, 0.48, 0.66];
  const bars = heights.map((h, i) => {
    const item = mesh(bar, i === 1 ? p.sky : p.blue, (i - 1) * 0.36, 0, 0.2);
    group.add(item);
    return item;
  });
  return {
    group,
    animate: (time, focus) =>
      bars.forEach((item, i) => {
        const h = heights[i] * (1 + Math.sin(time * 1.6 + i * 1.9) * (0.06 + 0.16 * focus));
        item.scale.y = h;
        item.position.y = -0.23 + h / 2;
      }),
  };
}

/** Training: a mortarboard with its tassel. */
function formation(p: Palette): SceneObject {
  const group = new Group();
  const hat = new Group();
  hat.add(mesh(new CylinderGeometry(0.47, 0.52, 0.46, 48), p.white, 0, -0.26, 0));
  const board = mesh(box(1.3, 0.1, 1.3, 0.04), p.blue, 0, 0.02, 0);
  board.rotation.y = Math.PI / 4;
  hat.add(board);
  hat.add(mesh(new CylinderGeometry(0.075, 0.075, 0.06, 24), p.sky, 0, 0.1, 0));
  const cord = new CatmullRomCurve3([
    new Vector3(0, 0.12, 0),
    new Vector3(0.34, 0.11, 0.2),
    new Vector3(0.62, 0.09, 0.32),
    new Vector3(0.68, -0.06, 0.36),
    new Vector3(0.68, -0.3, 0.36),
  ]);
  hat.add(mesh(new TubeGeometry(cord, 40, 0.024, 10), p.sky));
  hat.add(mesh(new SphereGeometry(0.06, 20, 14), p.sky, 0.68, -0.3, 0.36));
  hat.add(mesh(new CylinderGeometry(0.05, 0.095, 0.26, 20), p.sky, 0.68, -0.46, 0.36));
  hat.rotation.set(0.42, -0.12, -0.06);
  hat.position.y = 0.12;
  group.add(hat);
  return {
    group,
    animate: (time, focus) => {
      hat.rotation.z = -0.06 + Math.sin(time * 1.1) * 0.07 * focus;
      hat.position.y = 0.12 + Math.abs(Math.sin(time * 1.1)) * 0.06 * focus;
    },
  };
}

function shieldShape(k: number) {
  const s = new Shape();
  s.moveTo(0, 0.82 * k);
  s.bezierCurveTo(0.2 * k, 0.68 * k, 0.42 * k, 0.6 * k, 0.66 * k, 0.58 * k);
  s.lineTo(0.66 * k, 0.02 * k);
  s.bezierCurveTo(0.66 * k, -0.4 * k, 0.36 * k, -0.68 * k, 0, -0.84 * k);
  s.bezierCurveTo(-0.36 * k, -0.68 * k, -0.66 * k, -0.4 * k, -0.66 * k, 0.02 * k);
  s.lineTo(-0.66 * k, 0.58 * k);
  s.bezierCurveTo(-0.42 * k, 0.6 * k, -0.2 * k, 0.68 * k, 0, 0.82 * k);
  return s;
}

/** Cybersecurity: a shield and its check mark. */
function cyber(p: Palette): SceneObject {
  const group = new Group();
  group.add(mesh(extrude(shieldShape(1), 0.3, 0.05), p.white));
  group.add(mesh(extrude(shieldShape(0.8), 0.14, 0.03), p.blue, 0, 0, 0.13));
  const check = new Shape(
    [[-0.32, 0.02], [-0.2, 0.14], [-0.06, 0], [0.22, 0.28], [0.34, 0.16], [-0.06, -0.24]].map(([x, y]) => new Vector2(x, y)),
  );
  const tick = mesh(extrude(check, 0.14, 0.025), p.white, 0, 0, 0.24);
  group.add(tick);
  return {
    group,
    animate: (time, focus) => tick.scale.setScalar(1 + Math.sin(time * 1.8) * 0.07 * focus),
  };
}

/** In-store automation: an electronic shelf label on its rail, answering by radio. */
function magasin(p: Palette): SceneObject {
  const group = new Group();
  const label = new Group();
  label.add(mesh(extrude(roundedRect(1.5, 0.96, 0.12), 0.18, 0.04), p.white));
  label.add(mesh(box(1.26, 0.72, 0.04, 0.018), p.marine, 0, 0, 0.09));
  label.add(mesh(box(0.6, 0.09, 0.03, 0.012), p.white, -0.24, 0.23, 0.115));
  label.add(mesh(box(0.36, 0.06, 0.03, 0.012), p.sky, -0.36, 0.09, 0.115));
  const widths = [0.05, 0.025, 0.025, 0.07, 0.025, 0.05, 0.025, 0.07, 0.025, 0.025, 0.05, 0.025, 0.07, 0.05];
  let x = -0.54;
  for (const w of widths) {
    label.add(mesh(new BoxGeometry(w, 0.26, 0.03), p.white, x + w / 2, -0.17, 0.115));
    x += w + 0.036;
  }
  label.rotation.x = -0.14;
  label.position.y = -0.1;
  group.add(label);
  group.add(mesh(box(1.86, 0.16, 0.5, 0.05), p.blue, 0, -0.68, -0.02));
  const waves = [0.15, 0.29, 0.43].map((radius) => {
    const wave = mesh(new TorusGeometry(radius, 0.034, 12, 32, Math.PI / 2), p.sky);
    wave.position.set(0.5, 0.5, 0);
    wave.rotation.z = Math.PI / 4;
    group.add(wave);
    return wave;
  });
  return {
    group,
    animate: (time, focus) =>
      waves.forEach((wave, i) => {
        const beat = Math.max(0, Math.sin(time * 2.6 - i * 0.9));
        wave.scale.setScalar(1 + beat * 0.1 * (0.3 + focus));
      }),
  };
}

/** Automated marketing: a megaphone sending an email. */
function marketing(p: Palette): SceneObject {
  const group = new Group();
  const horn = new Group();
  const profile = [
    [0.17, -0.42], [0.2, -0.3], [0.26, -0.08], [0.36, 0.16], [0.52, 0.4], [0.58, 0.46], [0.57, 0.5], [0.5, 0.45], [0.33, 0.18], [0.22, -0.06], [0.14, -0.3], [0, -0.34],
  ].map(([x, y]) => new Vector2(x, y));
  const white = p.white.clone();
  white.side = DoubleSide;
  horn.add(mesh(new LatheGeometry(profile, 64), white));
  const rim = mesh(new TorusGeometry(0.565, 0.045, 16, 64), p.sky, 0, 0.47, 0);
  rim.rotation.x = Math.PI / 2;
  horn.add(rim);
  horn.add(mesh(new CylinderGeometry(0.2, 0.24, 0.3, 40), p.blue, 0, -0.52, 0));
  horn.add(mesh(new SphereGeometry(0.24, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), p.blue, 0, -0.66, 0));
  const grip = mesh(new CapsuleGeometry(0.085, 0.36, 8, 20), p.blue, -0.42, -0.36, 0);
  grip.rotation.z = Math.PI / 2 - 0.2;
  horn.add(grip);
  // The horn points right, slightly up and towards the visitor.
  horn.rotation.set(0, -0.5, -1.25, 'YXZ');
  horn.position.set(-0.3, 0.02, 0);
  group.add(horn);
  const mail = new Group();
  mail.add(mesh(box(0.56, 0.38, 0.07, 0.025), p.white));
  const flap = new Path([new Vector2(-0.25, 0.16), new Vector2(0, -0.04), new Vector2(0.25, 0.16)]).getPoints();
  mail.add(mesh(new TubeGeometry(new CatmullRomCurve3(flap.map((v) => new Vector3(v.x, v.y, 0.04)), false, 'catmullrom', 0), 24, 0.018, 8), p.blue));
  group.add(mail);
  return {
    group,
    animate: (time, focus) => {
      const drift = 0.5 + 0.5 * Math.sin(time * 1.2);
      mail.position.set(0.72 + drift * 0.08 * focus, 0.5 + drift * 0.1 * focus, 0.34);
      mail.rotation.set(-0.05, -0.25, 0.14 + drift * 0.06 * focus);
    },
  };
}

export const builders: Record<ServiceId, (p: Palette) => SceneObject> = { odoo, ia, formation, cyber, magasin, marketing };

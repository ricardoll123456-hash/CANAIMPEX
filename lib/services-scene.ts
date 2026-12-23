import {
  BoxGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PMREMGenerator,
  Raycaster,
  Scene,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { serviceIds, type ServiceId } from '@/lib/content';
import { builders, createMark, createPalette } from '@/lib/services-objects';

export type ServicesScene = {
  /** Brings one service to the front. */
  setActive: (index: number) => void;
  /** Draws while the section is on screen, stops otherwise. */
  setRunning: (running: boolean) => void;
  /** Service under a point of the screen, or -1. */
  pick: (clientX: number, clientY: number) => number;
  dispose: () => void;
};

/** Lets the page scroll and paint between two steps of the setup. */
const breathe = () => new Promise<void>((resolve) => setTimeout(resolve));

/** True when the processor draws in place of a graphics card (virtual machine, remote desktop, blocked driver). */
function isSoftware(context: WebGL2RenderingContext) {
  const info = context.getExtension('WEBGL_debug_renderer_info');
  const name = String(context.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : context.RENDERER));
  return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
}

const count = serviceIds.length;
const step = (Math.PI * 2) / count;
const radius = 2.75;
const tableTop = 0;
/** The front place is right of centre, so the service across the table shows beside the mark, not behind it. */
const frontAngle = 0.4;

/**
 * A turntable: the CANA mark in the middle, six services around it, each linked to the centre.
 * `still` draws one fixed picture (prefers-reduced-motion) with every service at the same rank.
 */
export async function createServicesScene(canvas: HTMLCanvasElement, still: boolean, active: number): Promise<ServicesScene> {
  // Asked for here rather than by three.js, which would log an error on devices without WebGL.
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' });
  if (!context) throw new Error('WebGL unavailable');
  const lite = isSoftware(context);
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = !lite;
  renderer.shadowMap.type = PCFShadowMap;

  await breathe();

  const scene = new Scene();
  const room = new RoomEnvironment();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, 0.05);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.52;
  room.dispose();
  pmrem.dispose();
  await breathe();

  const key = new DirectionalLight('#ffffff', 2.1);
  key.position.set(-4.5, 8, 5.5);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 5;
  key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 });
  const rimLight = new DirectionalLight('#6d9dff', 1.6);
  rimLight.position.set(5, 3, -6);
  scene.add(key, rimLight);

  const palette = createPalette();
  const camera = new PerspectiveCamera(28, 1, 1, 60);

  // Turntable
  const table = new Group();
  const plate = new Mesh(new CylinderGeometry(3.65, 3.55, 0.22, 128), palette.table);
  plate.position.y = tableTop - 0.11;
  plate.receiveShadow = true;
  const edge = new Mesh(new TorusGeometry(3.63, 0.018, 8, 160), palette.sky);
  edge.rotation.x = Math.PI / 2;
  edge.position.y = tableTop - 0.02;
  const hub = new Mesh(new CylinderGeometry(1.12, 1.18, 0.16, 96), palette.hub);
  hub.position.y = tableTop + 0.08;
  hub.receiveShadow = true;
  table.add(plate, edge, hub);
  scene.add(table);

  const mark = createMark(palette);
  mark.position.y = tableTop + 0.16;
  scene.add(mark);

  const off = new Color('#2a4a80');
  const on = new Color('#6d9dff');
  const beadGeometry = new SphereGeometry(0.065, 20, 14);
  const beadMaterial = new MeshBasicMaterial({ color: '#dbe6ff' });
  const hitGeometry = new SphereGeometry(0.95, 10, 8);
  const hitMaterial = new MeshBasicMaterial({ visible: false });

  const createItem = (id: ServiceId, index: number) => {
    const angle = index * step;
    // Link to the centre and pad: fixed to the turntable.
    const arm = new Group();
    arm.rotation.y = angle;
    const light = new MeshStandardMaterial({ color: off, emissive: on, emissiveIntensity: 0, roughness: 0.5 });
    const start = 1.16;
    const end = radius - 0.62;
    const link = new Mesh(new BoxGeometry(0.055, 0.03, end - start), light);
    link.position.set(0, tableTop + 0.012, (start + end) / 2);
    const pad = new Mesh(new TorusGeometry(0.62, 0.028, 10, 72), light);
    pad.rotation.x = Math.PI / 2;
    pad.position.set(0, tableTop + 0.012, radius);
    const beads = [0, 1].map(() => new Mesh(beadGeometry, beadMaterial));
    arm.add(link, pad, ...beads);
    table.add(arm);
    const { group, animate } = builders[id](palette);
    const hit = new Mesh(hitGeometry, hitMaterial);
    hit.userData.index = index;
    group.add(hit);
    scene.add(group);
    return { angle, light, beads, start, end, group, animate, hit, focus: 0 };
  };
  const items: ReturnType<typeof createItem>[] = [];
  for (const [index, id] of serviceIds.entries()) {
    items.push(createItem(id, index));
    await breathe();
  }

  // Pose, eased towards its target on every frame.
  let current = active;
  let ring = frontAngle - items[current].angle - 0.6;
  let intro = still ? 1 : 0;
  let time = 0;
  const pointer = new Vector2();
  const look = new Vector2();
  const base = new Vector3();
  const front = new Vector3();
  const target = new Vector3();
  let distance = 12;

  function pose(dt: number) {
    const ease = (rate: number) => 1 - Math.exp(-rate * dt);
    time += dt;
    if (still) {
      ring = frontAngle;
    } else {
      const goal = frontAngle - items[current].angle;
      const gap = MathUtils.euclideanModulo(goal - ring + Math.PI, Math.PI * 2) - Math.PI;
      ring += gap * ease(3.6);
      intro += (1 - intro) * ease(2.6);
      look.lerp(pointer, ease(3));
    }
    table.rotation.y = ring;
    const rise = MathUtils.smoothstep(intro, 0, 1);
    mark.scale.setScalar(0.5 + 0.5 * rise);
    mark.rotation.y = still ? 0 : Math.sin(time * 0.5) * 0.14 + look.x * 0.12;

    items.forEach((item, index) => {
      const goal = !still && index === current ? 1 : 0;
      item.focus += (goal - item.focus) * ease(4.2);
      const f = item.focus;
      const angle = item.angle + ring;
      const spread = radius * (0.35 + 0.65 * rise);
      base.set(Math.sin(angle) * spread, tableTop + (still ? 0.86 : 0.78), Math.cos(angle) * spread);
      base.y += still ? 0 : Math.sin(time * 1.1 + index * 1.7) * 0.05;
      front.set(0.72, tableTop + 1.14, radius + 0.6);
      item.group.position.lerpVectors(base, front, f);
      item.group.position.y += Math.sin(f * Math.PI) * 0.3;
      item.group.scale.setScalar((still ? 0.98 : 0.82 + 0.5 * f) * (0.3 + 0.7 * rise));
      // Every object keeps its face to the visitor; the one in front turns gently.
      item.group.rotation.y = still
        ? Math.sin(angle) * 0.3
        : Math.sin(angle) * 0.35 * (1 - f) + (Math.sin(time * 0.7) * 0.32 + look.x * 0.35) * f;
      item.group.rotation.x = look.y * 0.12 * f;
      item.animate?.(still ? 1.2 : time, f);

      item.light.color.lerpColors(off, on, still ? 0.6 : f);
      item.light.emissiveIntensity = still ? 0.15 : f * 0.8;
      item.beads.forEach((bead, i) => {
        const t = (time * 0.42 + i / 2) % 1;
        bead.visible = !still && f > 0.05;
        bead.position.set(0, tableTop + 0.05, MathUtils.lerp(item.start, item.end, t));
        bead.scale.setScalar(Math.sin(t * Math.PI) * f);
      });
    });

    const tilt = MathUtils.degToRad(still ? 34 : 25) - look.y * 0.04;
    const turn = look.x * 0.07;
    target.set(0, still ? 0.3 : 0.38, still ? 0 : 0.35);
    camera.position
      .set(Math.sin(turn) * Math.cos(tilt), Math.sin(tilt), Math.cos(turn) * Math.cos(tilt))
      .multiplyScalar(distance)
      .add(target);
    camera.lookAt(target);
  }

  let ratio = Math.min(window.devicePixelRatio || 1, lite && !still ? 1 : 2);
  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Keep the whole turntable in the frame, whatever its proportions.
    const half = Math.tan(MathUtils.degToRad(camera.fov / 2));
    distance = Math.max((still ? 2.95 : 2.6) / half, 3.75 / (half * camera.aspect)) + 1.6;
    camera.updateProjectionMatrix();
    pose(0);
    renderer.render(scene, camera);
  }

  let frame = 0;
  let last = 0;
  let slow = 0;
  let restAt = 0;
  // Counted in animated time: slow frames must not stop the scene halfway.
  const wake = () => (restAt = time + 1.8);
  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    const elapsed = last ? now - last : 16;
    // Without a graphics card: fewer frames, and none once the chosen service is in place.
    if (lite && (time > restAt || (last && elapsed < 45))) return;
    last = now;
    // A device that cannot keep up gets fewer pixels, not fewer frames.
    slow = elapsed > 30 && elapsed < 1000 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 24 && ratio > 1) {
      ratio = Math.max(1, ratio - 0.5);
      slow = 0;
      resize();
    }
    pose(Math.min(elapsed / 1000, 0.1));
    renderer.render(scene, camera);
  }

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    pointer.set((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
  };
  if (!still) window.addEventListener('pointermove', onPointer, { passive: true });

  pose(0);
  await renderer.compileAsync(scene, camera);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  const raycaster = new Raycaster();
  return {
    setActive(index) {
      current = index;
      wake();
    },
    setRunning(running) {
      if (still || running === Boolean(frame)) return;
      if (running) {
        last = 0;
        wake();
        frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    },
    pick(clientX, clientY) {
      const box = canvas.getBoundingClientRect();
      const point = new Vector2(((clientX - box.left) / box.width) * 2 - 1, 1 - ((clientY - box.top) / box.height) * 2);
      raycaster.setFromCamera(point, camera);
      const hits = raycaster.intersectObjects(items.map((item) => item.hit), false);
      return hits.length ? (hits[0].object.userData.index as number) : -1;
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointer);
      scene.traverse((object) => {
        if (!(object instanceof Mesh)) return;
        object.geometry.dispose();
        (object.material as MeshStandardMaterial).dispose();
      });
      key.shadow.map?.dispose();
      environment.dispose();
      renderer.dispose();
    },
  };
}

// The 3D stage for the career story: 64 rounded blocks that rebuild
// themselves into a new form for every chapter. Loaded lazily, so the text
// of the story never waits for three.js.

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, Environment, Html, Lightformer } from "@react-three/drei";
import { easing } from "maath";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { FormationKey } from "../../data/story";
import type { Theme } from "../../theme";
import { prefersReducedMotion } from "../../lib/motion";
import { BLOCK_COUNT, getFormation } from "./formations";

type Palette = { block: THREE.Color; accent: THREE.Color; line: THREE.Color; shadow: string; shadowOpacity: number };

function palette(theme: Theme): Palette {
  return theme === "dark"
    ? {
        block: new THREE.Color("#e7e5df"),
        accent: new THREE.Color("#6fc6b8"),
        line: new THREE.Color("#9d9c96"),
        shadow: "#000000",
        shadowOpacity: 0.55,
      }
    : {
        block: new THREE.Color("#ffffff"),
        accent: new THREE.Color("#1d8a7b"),
        line: new THREE.Color("#8a8984"),
        shadow: "#3d3e3a",
        shadowOpacity: 0.38,
      };
}

export type SceneProps = {
  formation: FormationKey;
  theme: Theme;
  /** Called when the chapter's action block (if any) is clicked. */
  onAction?: () => void;
  /** Label pointed at the chapter's key block. */
  annotation?: string;
  /** Work chapter: the tower highlighted right now (from the scene or the title list). */
  activeGroup?: number | null;
  /** Work chapter: the pointer moved onto, or off, a tower. */
  onGroupHover?: (group: number | null) => void;
  /** Work chapter: a tower was selected. */
  onGroupSelect?: (group: number) => void;
  /** Work chapter: the tower the camera dives into before its page opens. */
  focusGroup?: number | null;
  /** Work chapter: short names shown on the towers' markers. */
  groupLabels?: string[];
};

export default function Scene(props: SceneProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 32, near: 0.1, far: 60, position: [0, 0.8, 8.2] }}
      // Swipes on touch screens move the story; don't let the canvas eat them.
      style={{ touchAction: "pan-y" }}
    >
      <StageLights theme={props.theme} />
      <Blocks {...props} />
      <ContactShadows
        position={[0, -1.75, 0]}
        scale={14}
        far={4}
        blur={2.6}
        resolution={512}
        opacity={palette(props.theme).shadowOpacity}
        color={palette(props.theme).shadow}
      />
    </Canvas>
  );
}

function StageLights({ theme }: { theme: Theme }) {
  const dark = theme === "dark";
  return (
    <>
      <ambientLight intensity={dark ? 0.35 : 0.25} />
      <directionalLight position={[4, 7, 5]} intensity={dark ? 1.4 : 1.6} />
      <directionalLight position={[-6, 2, -4]} intensity={dark ? 0.5 : 0.2} />
      {/* A procedural studio for soft reflections: no HDR file to download. */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 6, 2]} scale={[10, 3, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.2} position={[-6, 1, 1]} scale={[4, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={0.8} position={[6, 0, -2]} scale={[4, 6, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" intensity={1.5} position={[3, 3, 6]} scale={2} />
      </Environment>
    </>
  );
}

// Per-block animation state, kept outside React so a chapter change never
// re-renders the canvas tree.
type BlockState = {
  pos: THREE.Vector3;
  scale: THREE.Vector3;
  quat: THREE.Quaternion;
  color: THREE.Color;
  releaseAt: number;
  travel: number; // distance to cover when released, for the lift arc
};

const tmpObj = new THREE.Object3D();
const tmpQuat = new THREE.Quaternion();
const tmpEuler = new THREE.Euler();
const tmpVec = new THREE.Vector3();
const tmpScale = new THREE.Vector3();
const tmpColor = new THREE.Color();
const camGoalPos = new THREE.Vector3();
const camGoalTarget = new THREE.Vector3();
const tmpDir = new THREE.Vector3();
const tmpCenter = new THREE.Vector3();

const STAGGER = 0.55; // seconds from the first block leaving to the last
const LIFT = 0.55;

function Blocks({
  formation,
  theme,
  onAction,
  annotation,
  activeGroup = null,
  onGroupHover,
  onGroupSelect,
  focusGroup = null,
  groupLabels = [],
}: SceneProps) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  const callout = useRef<THREE.Group>(null);
  const calloutEl = useRef<HTMLDivElement>(null);
  const lines = useRef<THREE.LineSegments>(null);
  const { camera, size } = useThree();

  const target = getFormation(formation);
  const colors = useMemo(() => palette(theme), [theme]);

  // Which tower (if any) each block belongs to.
  const groupOf = useMemo(() => {
    const arr = new Int8Array(BLOCK_COUNT).fill(-1);
    target.groups?.forEach((members, gi) => members.forEach((i) => (arr[i] = gi)));
    return arr;
  }, [target]);
  const hoverGroup = useRef<number | null>(null);
  const markers = useRef<(THREE.Group | null)[]>([]);

  const geometry = useMemo(() => new RoundedBoxGeometry(1, 1, 1, 4, 0.1), []);
  const material = useMemo(
    () => new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.06, envMapIntensity: 0.9 }),
    []
  );

  // Per-block colour. Created here, before the first frame, rather than as a
  // JSX <instancedBufferAttribute>: the JSX-attached buffer stopped reaching
  // the GPU after a few chapter changes (colours froze), while one assigned
  // directly keeps updating.
  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(BLOCK_COUNT * 3).fill(1), 3);
    m.instanceColor.setUsage(THREE.DynamicDrawUsage);
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  }, []);

  // Network links: enough room for the largest set of pairs.
  const lineGeometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(400 * 2 * 3), 3));
    g.setDrawRange(0, 0);
    return g;
  }, []);
  const lineMaterial = useMemo(
    () => new THREE.LineBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
    []
  );

  const state = useRef<BlockState[]>([]);
  const hovered = useRef<number | null>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const drag = useRef({ active: false, lastX: 0, yaw: 0, moved: 0 });
  const lineOpacity = useRef(0);
  const camPos = useRef(new THREE.Vector3(...target.camera.position));
  const camTarget = useRef(new THREE.Vector3(...target.camera.target));
  const firstFormation = useRef(true);

  // First frame: every block starts at the centre and bursts into place.
  if (state.current.length === 0) {
    for (let i = 0; i < BLOCK_COUNT; i++) {
      state.current.push({
        pos: prefersReducedMotion ? new THREE.Vector3(...target.positions[i]) : new THREE.Vector3(0, 0, 0),
        scale: prefersReducedMotion ? new THREE.Vector3(...target.scales[i]) : new THREE.Vector3(0.001, 0.001, 0.001),
        quat: new THREE.Quaternion(),
        color: (target.accent[i] ? colors.accent : colors.block).clone(),
        releaseAt: 0,
        travel: 0,
      });
    }
  }

  // A new chapter: each block holds its place, then leaves in build order.
  const clock = useThree((s) => s.clock);
  useEffect(() => {
    const now = clock.getElapsedTime();
    const first = firstFormation.current;
    firstFormation.current = false;
    state.current.forEach((b, i) => {
      b.releaseAt = now + (first ? 0.15 : 0) + target.order[i] * STAGGER;
      b.travel = b.pos.distanceTo(tmpVec.set(...target.positions[i]));
    });
    drag.current.yaw = 0;
  }, [formation, target, clock]);

  // Keep the pointer in normalised coordinates for the parallax tilt.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
      if (drag.current.active) {
        drag.current.yaw += (e.clientX - drag.current.lastX) * 0.006;
        drag.current.moved += Math.abs(e.clientX - drag.current.lastX);
        drag.current.lastX = e.clientX;
      }
    };
    const onUp = () => (drag.current.active = false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  // The stage is centred and lifted above the text, which sits along the
  // bottom of the page: a little on wide screens, more on narrow ones.
  const wide = size.width >= 1024;
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    if (wide) cam.setViewOffset(size.width, size.height, 0, size.height * 0.135, size.width, size.height);
    else cam.setViewOffset(size.width, size.height, 0, size.height * (size.width < 640 ? 0.26 : 0.22), size.width, size.height);
    cam.updateProjectionMatrix();
    return () => cam.clearViewOffset();
  }, [camera, size.width, size.height, wide]);

  useFrame((three, rawDelta) => {
    const m = mesh.current;
    const g = group.current;
    if (!m || !g) return;
    const delta = Math.min(rawDelta, 1 / 20);
    const t = three.clock.getElapsedTime();
    const snap = prefersReducedMotion;

    // Camera glides to the chapter's viewpoint; farther back on small screens.
    // On wide screens, step back as the window gets squarer so the stage
    // always fits in the space right of the text.
    const aspect = size.width / size.height;
    const zoom = wide
      ? THREE.MathUtils.clamp(2.05 / aspect, 1.1, 1.55)
      : (size.width < 640 ? 2.0 : 1.75) * (target.narrowZoom ?? 1);
    camGoalPos.set(...target.camera.position).multiplyScalar(zoom);
    camGoalTarget.set(...target.camera.target);
    // Opening a case study: the camera dives towards the chosen tower.
    const focusing = focusGroup !== null && !!target.groups?.[focusGroup];
    if (focusing) {
      const members = target.groups![focusGroup!];
      tmpCenter.set(0, 0, 0);
      members.forEach((i) => tmpCenter.add(state.current[i].pos));
      tmpCenter.divideScalar(members.length);
      g.localToWorld(tmpCenter);
      tmpDir.copy(camGoalPos).sub(camGoalTarget).normalize();
      camGoalTarget.copy(tmpCenter);
      camGoalPos.copy(tmpCenter).addScaledVector(tmpDir, wide ? 2.4 : 3.2);
    }
    const camSmooth = focusing ? 0.45 : 0.9;
    if (snap) camPos.current.copy(camGoalPos);
    else easing.damp3(camPos.current, camGoalPos, camSmooth, delta);
    if (snap) camTarget.current.copy(camGoalTarget);
    else easing.damp3(camTarget.current, camGoalTarget, camSmooth, delta);
    camera.position.copy(camPos.current);
    camera.lookAt(camTarget.current);

    // Group: slow spin, drag to turn, and a gentle tilt towards the cursor.
    if (!snap) {
      const spin = (target.spin ?? 0) * t;
      easing.dampAngle(g.rotation, "y", spin + drag.current.yaw + pointer.current.x * 0.18, 0.6, delta);
      easing.dampAngle(g.rotation, "x", pointer.current.y * 0.08, 0.6, delta);
    }

    for (let i = 0; i < BLOCK_COUNT; i++) {
      const b = state.current[i];
      const released = t >= b.releaseAt;

      if (released) {
        tmpVec.set(...target.positions[i]);
        // Drifting chapters breathe a little around their places.
        if (target.drift && !snap) {
          tmpVec.y += Math.sin(t * 0.8 + i * 1.7) * 0.05 * target.drift;
          tmpVec.x += Math.cos(t * 0.6 + i * 2.3) * 0.03 * target.drift;
        }
        // Lift on the way, so blocks travel over each other instead of through.
        const p = Math.min(1, (t - b.releaseAt) / 1.1);
        const lift = Math.sin(p * Math.PI) * Math.min(LIFT, b.travel * 0.22);
        tmpVec.y += lift;
        const gi = groupOf[i];
        const lit = gi >= 0 && gi === (focusing ? focusGroup : activeGroup);
        if (gi < 0 && i === hovered.current && !snap) tmpVec.y += 0.12;

        tmpScale.set(...target.scales[i]);
        if (gi < 0 && i === hovered.current) tmpScale.multiplyScalar(1.08);
        if (focusing) {
          // The chosen tower rises; the rest sink away.
          if (lit) tmpVec.y += 0.35;
          else {
            tmpVec.y -= 3.2;
            tmpScale.multiplyScalar(0.3);
          }
        } else if (lit && !snap) {
          tmpVec.y += 0.22;
        }
        tmpQuat.setFromEuler(tmpEuler.set(...target.rotations[i]));
        if (target.action === i && !snap) {
          tmpQuat.setFromEuler(tmpEuler.set(t * 0.5, t * 0.7, 0.2));
        }
        tmpColor.copy(target.accent[i] || lit ? colors.accent : colors.block);

        if (snap) {
          b.pos.copy(tmpVec);
          b.scale.copy(tmpScale);
          b.quat.copy(tmpQuat);
          b.color.copy(tmpColor);
        } else {
          easing.damp3(b.pos, tmpVec, 0.32, delta);
          easing.damp3(b.scale, tmpScale, 0.3, delta);
          b.quat.slerp(tmpQuat, 1 - Math.exp(-delta * 7));
          easing.dampC(b.color, tmpColor, 0.4, delta);
        }
      } else if (snap) {
        // Reduced motion: no waiting either.
        b.releaseAt = 0;
      }

      tmpObj.position.copy(b.pos);
      tmpObj.quaternion.copy(b.quat);
      tmpObj.scale.copy(b.scale);
      tmpObj.updateMatrix();
      m.setMatrixAt(i, tmpObj.matrix);
      m.setColorAt(i, b.color);
    }
    m.instanceMatrix.needsUpdate = true;

    // The callout rides on its block and flips sides near the right edge.
    const c = callout.current;
    if (c) {
      c.position.copy(state.current[target.anchor].pos);
      const el = calloutEl.current;
      if (el) {
        c.getWorldPosition(tmpVec).project(camera);
        const side = tmpVec.x > 0.35 ? "left" : "right";
        if (el.dataset.side !== side) el.dataset.side = side;
      }
    }
    if (m.instanceColor) m.instanceColor.needsUpdate = true;

    // Each tower's marker floats just above its top.
    target.groups?.forEach((members, gi) => {
      const mk = markers.current[gi];
      if (!mk) return;
      let x = 0;
      let z = 0;
      let top = -Infinity;
      members.forEach((i) => {
        const p = state.current[i].pos;
        x += p.x;
        z += p.z;
        top = Math.max(top, p.y + state.current[i].scale.y / 2);
      });
      mk.position.set(x / members.length, top + 0.12, z / members.length);
    });

    // Network links follow the blocks they join.
    const links = target.links;
    const wantLines = links ? 1 : 0;
    lineOpacity.current = snap ? wantLines : THREE.MathUtils.damp(lineOpacity.current, wantLines, 4, delta);
    const l = lines.current;
    if (l) {
      lineMaterial.color.copy(colors.line);
      lineMaterial.opacity = lineOpacity.current * (theme === "dark" ? 0.4 : 0.5);
      l.visible = lineOpacity.current > 0.01;
      if (l.visible && links) {
        const attr = lineGeometry.getAttribute("position") as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;
        links.forEach(([a, c], k) => {
          const pa = state.current[a].pos;
          const pc = state.current[c].pos;
          arr.set([pa.x, pa.y, pa.z, pc.x, pc.y, pc.z], k * 6);
        });
        lineGeometry.setDrawRange(0, links.length * 2);
        attr.needsUpdate = true;
      }
    }
  });

  const setHoverGroup = (gi: number | null) => {
    if (hoverGroup.current === gi) return;
    hoverGroup.current = gi;
    onGroupHover?.(gi);
  };
  const onMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (focusGroup !== null) return;
    const id = e.instanceId ?? null;
    hovered.current = id;
    const gi = id === null ? -1 : groupOf[id];
    setHoverGroup(gi >= 0 ? gi : null);
    document.body.style.cursor = gi >= 0 || id === target.action ? "pointer" : "grab";
  };
  const onOut = () => {
    hovered.current = null;
    setHoverGroup(null);
    document.body.style.cursor = "";
  };
  const onDown = (e: ThreeEvent<PointerEvent>) => {
    drag.current.moved = 0;
    if (e.pointerType === "touch") return; // touch swipes navigate instead
    drag.current.active = true;
    drag.current.lastX = e.clientX;
  };
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    if (drag.current.moved > 6 || e.instanceId === undefined || focusGroup !== null) return; // a drag, not a click
    const gi = groupOf[e.instanceId];
    if (gi >= 0) onGroupSelect?.(gi);
    else if (e.instanceId === target.action) onAction?.();
  };

  useEffect(() => () => void (document.body.style.cursor = ""), []);

  return (
    <group ref={group}>
      <instancedMesh
        ref={mesh}
        args={[geometry, material, BLOCK_COUNT]}
        onPointerMove={onMove}
        onPointerOut={onOut}
        onPointerDown={onDown}
        onClick={onClick}
        frustumCulled={false}
      />
      <lineSegments ref={lines} geometry={lineGeometry} material={lineMaterial} frustumCulled={false} />
      {/* Work chapter: a pulsing marker on every tower says "this opens". The
          title list beside the scene is the keyboard and screen-reader route,
          so these stay out of the tab order. */}
      {target.groups?.map((_, gi) => (
        <group key={`${formation}-${gi}`} ref={(el) => (markers.current[gi] = el)}>
          <Html zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
            <button
              type="button"
              tabIndex={-1}
              aria-hidden
              className="marker"
              data-active={(focusGroup ?? activeGroup) === gi}
              data-leaving={focusGroup !== null}
              style={{ animationDelay: `${1.1 + gi * 0.08}s` }}
              onPointerEnter={() => setHoverGroup(gi)}
              onPointerLeave={() => setHoverGroup(null)}
              onClick={() => focusGroup === null && onGroupSelect?.(gi)}
            >
              <span className="marker-ring" />
              <span className="marker-label">
                <span className="marker-num">{String(gi + 1).padStart(2, "0")}</span>
                <span className="marker-name">{groupLabels[gi]}</span>
                <span aria-hidden className="marker-arrow">↗</span>
              </span>
            </button>
          </Html>
        </group>
      ))}
      {annotation && (
        <group ref={callout}>
          <Html zIndexRange={[4, 0]} style={{ pointerEvents: "none" }}>
            {/* Keyed by chapter so the line draws itself again each time. */}
            <div key={formation} ref={calloutEl} className="callout" data-side="right" aria-hidden>
              <span className="callout-dot" />
              <svg className="callout-line" viewBox="0 0 72 44" width="72" height="44">
                <path d="M0 44 L26 0 H72" pathLength={1} />
              </svg>
              <span className="callout-label">{annotation}</span>
            </div>
          </Html>
        </group>
      )}
    </group>
  );
}

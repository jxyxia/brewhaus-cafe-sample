import { useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import { INK, Ink, Toon, easeOutBack, mulberry32, useFrameloop } from "@/components/three/toon";

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const smooth = (x: number) => x * x * (3 - 2 * x);

/** Scroll windows for each step of the drink. */
export const STEPS = {
  espresso: [0.04, 0.24],
  milk: [0.28, 0.5],
  biscoff: [0.52, 0.72],
  spice: [0.74, 0.88],
} as const;

/* cup shape: inner wall runs from r 0.58 at y 0.12 to r 0.74 at y 0.9 */
const INNER_BOTTOM = 0.12;
const INNER_TOP = 0.9;
const innerRadius = (y: number) => 0.58 + ((0.74 - 0.58) * (y - INNER_BOTTOM)) / (INNER_TOP - INNER_BOTTOM);
const LEVEL_ESPRESSO = 0.36;
const LEVEL_FULL = 0.8;

const COL = {
  espresso: new THREE.Color("#3B2014"),
  latte: new THREE.Color("#C9996A"),
  foam: new THREE.Color("#F1E2C8"),
};

function useCupGeometry() {
  return useMemo(() => {
    const cup = new THREE.LatheGeometry(
      [
        [0, 0],
        [0.5, 0],
        [0.6, 0.06],
        [0.7, 0.4],
        [0.78, 0.82],
        [0.8, 0.92],
        [0.76, 0.935],
        [0.74, INNER_TOP],
        [0.58, INNER_BOTTOM],
        [0, INNER_BOTTOM],
      ].map(([x, y]) => new THREE.Vector2(x, y)),
      64,
    );
    const saucer = new THREE.LatheGeometry(
      [
        [0, 0],
        [1.25, 0],
        [1.36, 0.08],
        [1.32, 0.12],
        [1.1, 0.1],
        [0.62, 0.06],
        [0, 0.06],
      ].map(([x, y]) => new THREE.Vector2(x, y)),
      64,
    );
    const pitcher = new THREE.LatheGeometry(
      [
        [0, 0],
        [0.3, 0],
        [0.34, 0.1],
        [0.33, 0.45],
        [0.26, 0.62],
        [0.27, 0.68],
      ].map(([x, y]) => new THREE.Vector2(x, y)),
      40,
    );
    return { cup, saucer, pitcher };
  }, []);
}

/** Crumbs fall from above and land on the foam and around the rim. */
function useCrumbs(count: number, seed: number, onRim: number, size: [number, number]) {
  return useMemo(() => {
    const rnd = mulberry32(seed);
    return Array.from({ length: count }, (_, i) => {
      const rim = i < count * onRim;
      const a = rnd() * Math.PI * 2;
      const end = rim
        ? new THREE.Vector3(Math.cos(a) * 0.77, 0.95 + rnd() * 0.03, Math.sin(a) * 0.77)
        : (() => {
            const r = Math.sqrt(rnd()) * (innerRadius(LEVEL_FULL) - 0.06);
            return new THREE.Vector3(Math.cos(a) * r, LEVEL_FULL + 0.015 + rnd() * 0.02, Math.sin(a) * r);
          })();
      const start = new THREE.Vector3(end.x * 0.6 + (rnd() - 0.5) * 0.4, 2.6 + rnd() * 1.4, end.z * 0.6 + (rnd() - 0.5) * 0.4);
      return {
        start,
        end,
        delay: rnd(),
        scale: size[0] + rnd() * (size[1] - size[0]),
        rot: new THREE.Euler(rnd() * 6, rnd() * 6, rnd() * 6),
        tone: rnd(),
      };
    });
  }, [count, seed, onRim, size]);
}

function Falling({
  progress,
  window: [a, b],
  count,
  seed,
  onRim,
  size,
  colors,
  geometry,
}: {
  progress: MotionValue<number>;
  window: readonly [number, number];
  count: number;
  seed: number;
  onRim: number;
  size: [number, number];
  colors: string[];
  geometry: "crumb" | "dust";
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const items = useCrumbs(count, seed, onRim, size);
  const m = useMemo(() => new THREE.Matrix4(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const v = useMemo(() => new THREE.Vector3(), []);
  const s = useMemo(() => new THREE.Vector3(), []);
  const last = useRef(-1);

  useLayoutEffect(() => {
    const mesh = ref.current!;
    const c = new THREE.Color();
    items.forEach((it, i) => mesh.setColorAt(i, c.set(colors[Math.floor(it.tone * colors.length)])));
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [items, colors]);

  useFrame(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const p = progress.get();
    if (Math.abs(p - last.current) < 1e-4) return;
    last.current = p;
    const span = b - a;
    items.forEach((it, i) => {
      const t = range(p, a + it.delay * span * 0.55, a + it.delay * span * 0.55 + span * 0.45);
      // gravity: slow start, fast landing
      const f = t * t;
      v.lerpVectors(it.start, it.end, f);
      if (t >= 1) v.copy(it.end);
      q.setFromEuler(it.rot);
      s.setScalar(t <= 0 ? 0.0001 : it.scale);
      m.compose(v, q, s);
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      {geometry === "crumb" ? <icosahedronGeometry args={[1, 0]} /> : <sphereGeometry args={[1, 6, 4]} />}
      <Toon />
    </instancedMesh>
  );
}

function Drink({ progress, compact }: { progress: MotionValue<number>; compact: boolean }) {
  const geo = useCupGeometry();
  const spin = useRef<THREE.Group>(null);
  const surface = useRef<THREE.Mesh>(null);
  const surfaceMat = useRef<THREE.MeshBasicMaterial>(null);
  const espresso = useRef<THREE.Mesh>(null);
  const milk = useRef<THREE.Mesh>(null);
  const pitcher = useRef<THREE.Group>(null);
  const rim = useRef<THREE.Mesh>(null);
  const puffs = useRef<(THREE.Mesh | null)[]>([]);
  const color = useMemo(() => new THREE.Color(), []);

  useFrame(({ clock, pointer }) => {
    const p = progress.get();
    const time = clock.elapsedTime;

    // the cup turns slowly as it fills, and leans to the pointer
    if (spin.current) {
      spin.current.rotation.y = -0.6 + p * Math.PI * 0.9 + Math.sin(time * 0.5) * 0.05 + pointer.x * 0.25;
      spin.current.rotation.x = pointer.y * -0.06;
      const intro = easeOutBack(range(p, -0.02, 0.06));
      spin.current.scale.setScalar(Math.max(0.6 + intro * 0.4, 0.001));
    }

    // liquid level and colour
    const e = smooth(range(p, ...STEPS.espresso));
    const mk = smooth(range(p, ...STEPS.milk));
    const level = INNER_BOTTOM + 0.01 + (LEVEL_ESPRESSO - INNER_BOTTOM) * e + (LEVEL_FULL - LEVEL_ESPRESSO) * mk;
    if (surface.current) {
      surface.current.position.y = level;
      surface.current.scale.setScalar(innerRadius(level) - 0.005);
      surface.current.visible = e > 0.01;
    }
    if (surfaceMat.current) {
      color.copy(COL.espresso).lerp(COL.latte, range(mk, 0, 0.7)).lerp(COL.foam, range(mk, 0.6, 1));
      surfaceMat.current.color.copy(color);
    }

    // espresso stream
    if (espresso.current) {
      const on = p > STEPS.espresso[0] && p < STEPS.espresso[1] - 0.015;
      espresso.current.visible = on;
      const top = 3.4;
      espresso.current.scale.set(1 + Math.sin(time * 30) * 0.15, top - level, 1);
      espresso.current.position.set(0.05, (top + level) / 2, 0);
    }

    // milk pitcher tips in from the right and pours
    if (pitcher.current) {
      const inT = range(p, STEPS.milk[0] - 0.04, STEPS.milk[0] + 0.02);
      const outT = range(p, STEPS.milk[1] - 0.01, STEPS.milk[1] + 0.05);
      const show = inT * (1 - outT);
      // pivot sits on the spout, right above the milk stream
      pitcher.current.position.set(0.36 + (1 - show) * 2.6, 1.92, 0.05);
      pitcher.current.rotation.z = 0.2 + show * 1.25;
      pitcher.current.visible = show > 0.01;
    }
    if (milk.current) {
      const on = p > STEPS.milk[0] + 0.02 && p < STEPS.milk[1] - 0.02;
      milk.current.visible = on;
      const top = 1.9;
      milk.current.scale.set(1 + Math.sin(time * 24) * 0.12, Math.max(top - level, 0.01), 1);
      milk.current.position.set(0.36, (top + level) / 2, 0.05);
    }

    // Biscoff crumb rim
    if (rim.current) {
      const t = range(p, STEPS.biscoff[0] + 0.06, STEPS.biscoff[1]);
      // the crumb ring drops onto the rim
      rim.current.position.y = 0.93 + Math.pow(1 - t, 2) * 1.6;
      rim.current.visible = t > 0;
    }

    // steam once it's finished
    const done = range(p, STEPS.spice[1] - 0.02, STEPS.spice[1] + 0.06);
    puffs.current.forEach((m, i) => {
      if (!m) return;
      const q = (time * 0.35 + i / 3) % 1;
      m.position.set(Math.sin(q * 6 + i * 2) * 0.15 + (i - 1) * 0.18, LEVEL_FULL + 0.3 + q * 1.3, 0);
      m.scale.setScalar(Math.max(Math.sin(q * Math.PI) * (0.6 + i * 0.12) * done, 0.0001));
    });
  });

  return (
    <group position={[compact ? 0 : 0.15, -0.55, 0]}>
      <group ref={spin}>
        <mesh geometry={geo.saucer} receiveShadow>
          <Toon color="#FFFFFF" side={THREE.DoubleSide} />
          <Ink w={0.012} />
        </mesh>
        <group position={[0, 0.06, 0]}>
          <mesh geometry={geo.cup} castShadow>
            <Toon color="#FFFFFF" side={THREE.DoubleSide} />
            <Ink w={0.014} />
          </mesh>
          <mesh position={[0.78, 0.5, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <torusGeometry args={[0.22, 0.06, 12, 24, Math.PI]} />
            <Toon color="#FFFFFF" />
            <Ink w={0.01} />
          </mesh>
          <mesh ref={surface} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
            <circleGeometry args={[1, 48]} />
            <meshBasicMaterial ref={surfaceMat} color="#3B2014" toneMapped={false} />
          </mesh>
          <mesh ref={rim} position={[0, 0.93, 0]} rotation={[Math.PI / 2, 0, 0]} visible={false}>
            <torusGeometry args={[0.77, 0.05, 10, 64]} />
            <Toon color="#B9773A" />
          </mesh>
          <Falling
            progress={progress}
            window={STEPS.biscoff}
            count={140}
            seed={9}
            onRim={0.45}
            size={[0.025, 0.05]}
            colors={["#B9773A", "#A0612A", "#C98B4B", "#8E5524"]}
            geometry="crumb"
          />
          <Falling
            progress={progress}
            window={STEPS.spice}
            count={220}
            seed={21}
            onRim={0}
            size={[0.008, 0.014]}
            colors={["#6B3A1A", "#7E4723", "#5A2F14"]}
            geometry="dust"
          />
          {[0, 1, 2].map((i) => (
            <mesh key={i} ref={(m) => (puffs.current[i] = m)} scale={0.0001}>
              <icosahedronGeometry args={[0.12, 1]} />
              <Toon color="#FFFFFF" />
              <Ink w={0.012} />
            </mesh>
          ))}
        </group>
      </group>

      {/* pours stay upright while the cup turns */}
      <mesh ref={espresso} visible={false}>
        <cylinderGeometry args={[0.045, 0.06, 1, 10]} />
        <meshBasicMaterial color="#3B2014" />
      </mesh>
      <mesh ref={milk} visible={false}>
        <cylinderGeometry args={[0.05, 0.07, 1, 10]} />
        <meshBasicMaterial color="#FBF6EC" />
      </mesh>
      <group ref={pitcher} visible={false}>
        <mesh geometry={geo.pitcher} position={[0.27, -0.68, 0]}>
          <Toon color="#C9CDD2" side={THREE.DoubleSide} />
          <Ink w={0.012} />
        </mesh>
        <mesh position={[0.56, -0.34, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <torusGeometry args={[0.16, 0.035, 8, 16, Math.PI]} />
          <Toon color="#C9CDD2" />
          <Ink w={0.008} />
        </mesh>
      </group>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]} receiveShadow>
        <circleGeometry args={[2.4, 48]} />
        <shadowMaterial opacity={0.18} color={INK} />
      </mesh>
    </group>
  );
}

export default function LatteScene({ progress, compact }: { progress: MotionValue<number>; compact: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const invalidateRef = useRef<() => void>(() => undefined);
  const frameloop = useFrameloop(true, wrap, invalidateRef);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        shadows
        flat
        frameloop={frameloop}
        dpr={compact ? [1, 1.5] : [1, 1.8]}
        camera={{ position: compact ? [0, 4.6, 8.6] : [0, 3.4, 6.0], fov: compact ? 34 : 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ camera, invalidate }) => {
          camera.lookAt(0, 0.45, 0);
          invalidateRef.current = invalidate;
        }}
      >
        <hemisphereLight args={["#FFFBF2", "#E8C75A", 1.5]} />
        <directionalLight
          position={[3, 6, 4]}
          intensity={1.8}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0006}
          shadow-camera-left={-3}
          shadow-camera-right={3}
          shadow-camera-top={3}
          shadow-camera-bottom={-3}
        />
        <Drink progress={progress} compact={compact} />
      </Canvas>
    </div>
  );
}

import { useMemo, useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { Box, INK, Ink, Toon, easeOutBack, mulberry32, useFrameloop } from "@/components/three/toon";

/**
 * A playful, not-to-scale map of the café's corner of Dadar West: the station and its
 * railway line, Kabutar Khana with its pigeons, and the café on Bhavani Shankar Road.
 */
const C = {
  ground: "#EFE7D6",
  road: "#55504A",
  mural: "#F6CE3B",
  pendant: "#EE7A2C",
  brick: "#E5432F",
  leaf: "#3E8E5A",
  chalk: "#F7F3EA",
  rail: "#8A8279",
};

const BLOCK_COLORS = ["#F3D9C0", "#CFE6DD", "#F7EBC2", "#D7E3F2", "#F2CFCF", "#E9E1D2"];

const KK = new THREE.Vector3(-0.6, 0, 0.55); // Kabutar Khana
const CAFE = new THREE.Vector3(1.85, 0, -1.25);

function Label({ children, tone = "white" }: { children: ReactNode; tone?: "white" | "yellow" | "ink" }) {
  const bg = tone === "yellow" ? "bg-mural text-ink" : tone === "ink" ? "bg-ink text-chalk" : "bg-white text-ink";
  return (
    <div
      className={`pointer-events-none whitespace-nowrap rounded-full border-2 border-ink px-2.5 py-0.5 font-display text-[11px] font-bold shadow-[2px_2px_0_#17130F] sm:text-xs ${bg}`}
    >
      {children}
    </div>
  );
}

/** Grows each piece up out of the map when it first appears. */
function Rise({ delay, children }: { delay: number; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const start = useRef<number | null>(null);
  useFrame(({ clock }) => {
    const g = ref.current;
    if (!g) return;
    if (start.current === null) start.current = clock.elapsedTime;
    const t = THREE.MathUtils.clamp((clock.elapsedTime - start.current - delay) / 0.6, 0, 1);
    g.scale.set(1, Math.max(t === 0 ? 0.001 : easeOutBack(t), 0.001), 1);
  });
  return (
    <group ref={ref} scale={[1, 0.001, 1]}>
      {children}
    </group>
  );
}

function Roads() {
  return (
    <group position={[0, 0.011, 0]}>
      {/* main road past Kabutar Khana */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.7, 0, 0.55]}>
        <planeGeometry args={[7.2, 0.62]} />
        <meshBasicMaterial color={C.road} />
      </mesh>
      {/* Bhavani Shankar Rd */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.1, 0, -0.6]}>
        <planeGeometry args={[0.5, 2.9]} />
        <meshBasicMaterial color={C.road} />
      </mesh>
      {/* a back lane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.3, 0, -2.05]}>
        <planeGeometry args={[5.4, 0.4]} />
        <meshBasicMaterial color={C.road} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.6, 0.002, 1.75]}>
        <planeGeometry args={[0.45, 1.8]} />
        <meshBasicMaterial color={C.road} />
      </mesh>
      {/* lane markings */}
      {[-1.9, -1.2, 0.3, 1.9, 2.7, 3.5].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.003, 0.55]}>
          <planeGeometry args={[0.32, 0.04]} />
          <meshBasicMaterial color="#F3EFE6" />
        </mesh>
      ))}
    </group>
  );
}

function Railway() {
  const train = useRef<THREE.Group>(null);
  const sleepers = useMemo(() => Array.from({ length: 26 }, (_, i) => -3.25 + i * 0.26), []);
  useFrame(({ clock }) => {
    if (!train.current) return;
    // a Mumbai local rolling through Dadar, looping
    const t = (clock.elapsedTime * 0.55) % 9;
    train.current.position.z = 4.5 - t;
  });
  return (
    <group position={[-3.15, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <planeGeometry args={[0.9, 7]} />
        <meshBasicMaterial color="#CFC4B2" />
      </mesh>
      {sleepers.map((z) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.016, z]}>
          <planeGeometry args={[0.5, 0.06]} />
          <meshBasicMaterial color="#8E7B66" />
        </mesh>
      ))}
      {[-0.14, 0.14].map((x) => (
        <mesh key={x} position={[x, 0.03, 0]}>
          <boxGeometry args={[0.03, 0.03, 7]} />
          <meshBasicMaterial color={C.rail} />
        </mesh>
      ))}
      {/* platform and station */}
      <Rise delay={0.2}>
        <Box args={[0.5, 0.12, 2.6]} color="#E2D6C2" position={[0.62, 0.06, -0.3]} ink={0.01} />
        <Box args={[0.55, 0.06, 2.6]} color={C.brick} position={[0.62, 0.62, -0.3]} ink={0.01} />
        {[-1.4, -0.3, 0.8].map((z) => (
          <mesh key={z} position={[0.62, 0.36, z]}>
            <cylinderGeometry args={[0.02, 0.02, 0.5, 5]} />
            <meshBasicMaterial color={INK} />
          </mesh>
        ))}
      </Rise>
      <Html position={[0.62, 0.9, -1.45]} center zIndexRange={[20, 0]}>
        <Label tone="ink">Dadar station</Label>
      </Html>
      <group ref={train}>
        {[0, 1, 2].map((i) => (
          <group key={i} position={[0, 0.16, i * 0.82]}>
            <Box args={[0.34, 0.24, 0.76]} color="#F2E9D8" position={[0, 0, 0]} ink={0.008} />
            <Box args={[0.35, 0.07, 0.77]} color="#8C2F39" position={[0, 0.04, 0]} ink={false} />
            <Box args={[0.36, 0.03, 0.74]} color="#6E6A65" position={[0, 0.135, 0]} ink={false} />
          </group>
        ))}
      </group>
    </group>
  );
}

function Blocks() {
  const blocks = useMemo(() => {
    const rnd = mulberry32(17);
    const lots: [number, number, number, number][] = [
      // x, z, width, depth
      [-2.0, -1.0, 0.9, 1.1],
      [-1.0, -1.0, 0.8, 1.1],
      [-0.05, -1.0, 0.85, 1.1],
      [2.6, -1.0, 1.4, 1.1],
      [3.8, -1.0, 0.8, 1.1],
      [-2.0, 1.55, 0.9, 1.2],
      [0.5, 1.55, 1.4, 1.2],
      [1.85, 1.55, 1.0, 1.2],
      [3.2, 1.55, 1.2, 1.2],
      [-1.6, -2.85, 1.6, 0.9],
      [0.3, -2.85, 1.6, 0.9],
      [2.2, -2.85, 1.6, 0.9],
      [3.8, -2.85, 1.0, 0.9],
    ];
    return lots.map(([x, z, w, d], i) => ({
      x,
      z,
      w,
      d,
      h: 0.35 + rnd() * 0.75,
      color: BLOCK_COLORS[i % BLOCK_COLORS.length],
    }));
  }, []);
  return (
    <group>
      {blocks.map((b, i) => (
        <Rise key={i} delay={0.15 + i * 0.04}>
          <Box args={[b.w, b.h, b.d]} color={b.color} position={[b.x, b.h / 2, b.z]} ink={0.012} />
          {/* Mumbai rooftop water tanks */}
          {i % 3 === 0 && (
            <mesh position={[b.x + b.w * 0.25, b.h + 0.08, b.z]}>
              <cylinderGeometry args={[0.08, 0.08, 0.16, 10]} />
              <Toon color="#2E2C2A" />
            </mesh>
          )}
        </Rise>
      ))}
    </group>
  );
}

function KabutarKhana() {
  const flock = useRef<THREE.Group>(null);
  const birds = useMemo(() => {
    const rnd = mulberry32(4);
    return Array.from({ length: 10 }, () => ({ r: 0.35 + rnd() * 0.35, h: 0.75 + rnd() * 0.45, s: 0.8 + rnd() * 0.8, p: rnd() * 6 }));
  }, []);
  const refs = useRef<(THREE.Group | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    birds.forEach((b, i) => {
      const g = refs.current[i];
      if (!g) return;
      const a = t * b.s + b.p;
      g.position.set(Math.cos(a) * b.r, b.h + Math.sin(t * 2 + b.p) * 0.08, Math.sin(a) * b.r);
      g.rotation.y = -a;
      const w = g.children[1] as THREE.Mesh | undefined;
      if (w) w.rotation.z = Math.sin(t * 22 + b.p) * 0.7;
    });
  });
  return (
    <group position={KK.toArray()}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[0.46, 32]} />
        <Toon color="#E6DCC6" />
      </mesh>
      <Rise delay={0.35}>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.32, 0.36, 0.12, 24]} />
          <Toon color={C.chalk} />
          <Ink w={0.01} />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.22, 0.32, Math.sin(a) * 0.22]}>
              <cylinderGeometry args={[0.018, 0.018, 0.4, 5]} />
              <meshBasicMaterial color={INK} />
            </mesh>
          );
        })}
        <mesh position={[0, 0.54, 0]}>
          <sphereGeometry args={[0.27, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <Toon color={C.leaf} />
          <Ink w={0.01} />
        </mesh>
      </Rise>
      <group ref={flock}>
        {birds.map((_, i) => (
          <group key={i} ref={(g) => (refs.current[i] = g)}>
            <mesh scale={[0.03, 0.025, 0.05]}>
              <sphereGeometry args={[1, 8, 6]} />
              <Toon color="#9AA0AE" />
            </mesh>
            <mesh>
              <boxGeometry args={[0.12, 0.006, 0.035]} />
              <Toon color="#868C9C" />
            </mesh>
          </group>
        ))}
      </group>
      <Html position={[0.15, 1.3, 0.25]} center zIndexRange={[20, 0]}>
        <Label>Kabutar Khana</Label>
      </Html>
    </group>
  );
}

function Cafe({ label }: { label: ReactNode }) {
  const pin = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  // teardrop map pin: a point at the bottom, a round head on top
  const pinGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [new THREE.Vector2(0, 0)];
    for (let i = 0; i <= 16; i++) {
      const a = -0.85 + (i / 16) * (Math.PI / 2 + 0.85);
      pts.push(new THREE.Vector2(Math.max(Math.cos(a) * 0.22, 0), 0.42 + Math.sin(a) * 0.22));
    }
    return new THREE.LatheGeometry(pts, 24);
  }, []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (pin.current) {
      pin.current.position.y = 1.05 + Math.abs(Math.sin(t * 2.4)) * 0.22;
      pin.current.rotation.y = t * 0.8;
    }
    if (ring.current) {
      const k = (t * 0.7) % 1;
      ring.current.scale.setScalar(0.4 + k * 1.4);
      (ring.current.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - k);
    }
  });
  return (
    <group position={CAFE.toArray()}>
      <Rise delay={0.55}>
        <Box args={[0.95, 0.42, 0.75]} color={C.chalk} position={[0, 0.21, 0]} ink={0.012} />
        <Box args={[0.95, 0.36, 0.75]} color={C.mural} position={[0, 0.6, 0]} ink={0.012} />
        <mesh position={[-0.5, 0.36, 0]} rotation={[0, 0, -0.5]}>
          <boxGeometry args={[0.03, 0.04, 0.68]} />
          <Toon color={C.pendant} />
          <Ink w={0.006} />
        </mesh>
        <mesh position={[-0.53, 0.32, 0]} rotation={[0, 0, -0.55]}>
          <boxGeometry args={[0.18, 0.02, 0.66]} />
          <Toon color={C.pendant} />
          <Ink w={0.006} />
        </mesh>
      </Rise>
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[0.5, 0.58, 40]} />
        <meshBasicMaterial color={C.brick} transparent opacity={0.6} />
      </mesh>
      <group ref={pin} position={[0, 1.05, 0]}>
        <mesh geometry={pinGeo}>
          <Toon color={C.brick} side={THREE.DoubleSide} />
          <Ink w={0.012} />
        </mesh>
        <mesh position={[0, 0.42, 0]}>
          <sphereGeometry args={[0.085, 14, 10]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
      </group>
      <Html position={[0, 2.05, 0]} center zIndexRange={[20, 0]}>
        {label}
      </Html>
    </group>
  );
}

/** Dotted walk from Kabutar Khana to the café, drawn dot by dot. */
function Route() {
  const dots = useMemo(() => {
    const path = new THREE.CatmullRomCurve3([
      new THREE.Vector3(KK.x + 0.5, 0.04, KK.z),
      new THREE.Vector3(1.1, 0.04, 0.55),
      new THREE.Vector3(1.1, 0.04, -0.5),
      new THREE.Vector3(1.1, 0.04, -1.25),
      new THREE.Vector3(CAFE.x - 0.5, 0.04, CAFE.z),
    ]);
    return path.getSpacedPoints(22);
  }, []);
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * 0.5) % 1.6;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const on = THREE.MathUtils.clamp((t * dots.length - i) / 2, 0, 1);
      m.scale.setScalar(Math.max(on, 0.001));
    });
  });
  return (
    <group>
      {dots.map((p, i) => (
        <mesh key={i} ref={(m) => (refs.current[i] = m)} position={p} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.055, 12]} />
          <meshBasicMaterial color={C.mural} />
        </mesh>
      ))}
    </group>
  );
}

function Trees() {
  const spots = useMemo(() => {
    const rnd = mulberry32(8);
    return [
      [-2.6, 0.2],
      [-1.5, 0.2],
      [0.3, 0.2],
      [2.4, 0.95],
      [3.9, 0.95],
      [-1.2, 2.5],
      [2.6, 2.5],
      [4.3, -1.9],
      [-2.6, -2.05],
    ].map(([x, z]) => ({ x, z, s: 0.16 + rnd() * 0.08 }));
  }, []);
  return (
    <group>
      {spots.map((t, i) => (
        <Rise key={i} delay={0.7 + i * 0.03}>
          <mesh position={[t.x, 0.12, t.z]}>
            <cylinderGeometry args={[0.025, 0.03, 0.24, 5]} />
            <meshBasicMaterial color="#6B4A2E" />
          </mesh>
          <mesh position={[t.x, 0.3 + t.s * 0.6, t.z]}>
            <icosahedronGeometry args={[t.s, 0]} />
            <Toon color={C.leaf} />
            <Ink w={0.008} />
          </mesh>
        </Rise>
      ))}
    </group>
  );
}

function Rig({ compact, cafeLabel }: { compact: boolean; cafeLabel: ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock, pointer }) => {
    if (!g.current) return;
    const target = Math.sin(clock.elapsedTime * 0.18) * 0.14 + pointer.x * 0.12;
    g.current.rotation.y += (target - g.current.rotation.y) * 0.04;
  });
  return (
    <group ref={g} scale={compact ? 0.82 : 1}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9.4, 7.2]} />
        <Toon color={C.ground} />
      </mesh>
      <Box args={[9.4, 0.25, 7.2]} color={C.ground} position={[0, -0.13, 0]} ink={0.025} shadow={false} />
      <Roads />
      <Railway />
      <Blocks />
      <KabutarKhana />
      <Route />
      <Trees />
      <Cafe label={cafeLabel} />
    </group>
  );
}

export default function MapScene({ compact, cafeLabel }: { compact: boolean; cafeLabel: ReactNode }) {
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
        camera={{ position: [5.2, 7.4, 8.6], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ camera, invalidate }) => {
          camera.lookAt(0.3, 0, 0);
          invalidateRef.current = invalidate;
        }}
      >
        <hemisphereLight args={["#FFFBF2", "#D8CBB2", 1.45]} />
        <directionalLight position={[4, 8, 5]} intensity={1.6} />
        <Rig compact={compact} cafeLabel={cafeLabel} />
      </Canvas>
    </div>
  );
}

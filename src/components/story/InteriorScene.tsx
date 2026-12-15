import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import { Box, INK, Ink, Toon, canvasTexture, easeOutBack, mulberry32, useFrameloop } from "@/components/three/toon";
import { MURAL_UMBRELLAS, drawMural } from "@/components/three/mural";

const C = {
  chalk: "#F7F3EA",
  white: "#FFFFFF",
  floor: "#EEE7DA",
  ceiling: "#3A3632",
  mural: "#F6CE3B",
  pendant: "#EE7A2C",
  brick: "#E5432F",
  sky: "#4BA3E3",
  bloom: "#E8559A",
  leaf: "#3E8E5A",
  terracotta: "#C9673E",
  biscoff: "#B9773A",
  wood: "#D9B98C",
  seat: "#E6D3B3",
  steel: "#C9CDD2",
};

/** Real items and prices from the café's current menu, chalked on the board above the bar. */
const BOARD = [
  ["Biscoff Velvet Latte", "199"],
  ["Waffle Pops", "209"],
  ["Biscoff Cheesecake", "209"],
  ["Loaded Nachos", "249"],
  ["Penne Veg Pasta", "299"],
  ["Lebanese Power Bowl", "299"],
  ["Brew Special Meal", "349"],
];

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));

/* ------------------------------------------------------------------ */
/* Textures                                                            */
/* ------------------------------------------------------------------ */
function useTextures(fontsReady: boolean) {
  return useMemo(() => {
    const display = '"Bricolage Grotesque", system-ui, sans-serif';

    const mural = canvasTexture(1536, 672, (ctx) => drawMural(ctx, 3, false));

    const tiles = canvasTexture(512, 512, (ctx) => {
      ctx.fillStyle = C.floor;
      ctx.fillRect(0, 0, 512, 512);
      const rnd = mulberry32(3);
      // terrazzo flecks
      for (let i = 0; i < 900; i++) {
        ctx.fillStyle = ["#D8CDB8", "#C9B9A0", "#E9B8A8", "#BFC8C2"][Math.floor(rnd() * 4)];
        ctx.fillRect(rnd() * 512, rnd() * 512, 2 + rnd() * 3, 2 + rnd() * 3);
      }
      ctx.strokeStyle = "rgba(23,19,15,0.12)";
      ctx.lineWidth = 3;
      ctx.strokeRect(0, 0, 512, 512);
    });
    tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping;
    tiles.repeat.set(8, 8);

    const board = canvasTexture(1024, 352, (ctx) => {
      ctx.fillStyle = "#1F1B17";
      ctx.fillRect(0, 0, 1024, 352);
      ctx.strokeStyle = "#F6CE3B";
      ctx.lineWidth = 6;
      ctx.strokeRect(14, 14, 996, 324);
      ctx.fillStyle = "#F6CE3B";
      ctx.font = `800 40px ${display}`;
      ctx.textBaseline = "middle";
      ctx.fillText("TODAY AT THE BREW BAR", 46, 54);
      ctx.font = `700 34px Caveat, cursive`;
      ctx.fillStyle = "#FBF8F1";
      const col = (items: string[][], x: number) =>
        items.forEach(([n, p], i) => {
          const y = 118 + i * 52;
          ctx.textAlign = "left";
          ctx.fillText(n, x, y);
          ctx.textAlign = "right";
          ctx.fillText(`₹${p}`, x + 420, y);
        });
      col(BOARD.slice(0, 4), 46);
      col(BOARD.slice(4), 540);
    });

    // view through the side windows: Mumbai sky and the bougainvillea outside
    const outside = canvasTexture(512, 384, (ctx) => {
      const g = ctx.createLinearGradient(0, 0, 0, 384);
      g.addColorStop(0, "#BFE4F7");
      g.addColorStop(1, "#FFF4DC");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 384);
      ctx.fillStyle = "#E8DFCF";
      ctx.fillRect(300, 90, 160, 300);
      ctx.fillStyle = "#F2D6A2";
      ctx.fillRect(40, 140, 140, 250);
      const rnd = mulberry32(11);
      for (let i = 0; i < 260; i++) {
        const x = rnd() < 0.5 ? rnd() * 170 : 512 - rnd() * 140;
        const y = rnd() * 384;
        ctx.fillStyle = rnd() < 0.6 ? "#E8559A" : rnd() < 0.5 ? "#3E8E5A" : "#F27DB5";
        ctx.beginPath();
        ctx.arc(x, y, 5 + rnd() * 9, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    const sign = canvasTexture(1024, 128, (ctx) => {
      ctx.fillStyle = INK;
      ctx.fillRect(0, 0, 1024, 128);
      ctx.fillStyle = "#FBF8F1";
      ctx.font = `800 74px ${display}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "8px";
      ctx.fillText("BREW HAUS CAFÉ", 512, 68);
    });

    return { mural, tiles, board, outside, sign };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fontsReady]);
}

function useFontsReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    Promise.all([document.fonts.load('800 40px "Bricolage Grotesque"'), document.fonts.load("700 34px Caveat")])
      .catch(() => undefined)
      .then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);
  return ready;
}

/* ------------------------------------------------------------------ */
/* Room                                                                */
/* ------------------------------------------------------------------ */
function Room({ tex }: { tex: ReturnType<typeof useTextures> }) {
  return (
    <group>
      {/* floor, ceiling */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 8]} />
        <Toon map={tex.tiles} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.2, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshBasicMaterial color={C.ceiling} />
      </mesh>
      {/* exposed services along the dark ceiling */}
      {[-1.6, 1.4].map((x) => (
        <mesh key={x} position={[x, 3.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 8, 10]} />
          <Toon color="#5A5550" />
        </mesh>
      ))}

      {/* back wall (brew bar), left wall (mural), right wall (windows) */}
      <Box args={[8, 3.2, 0.2]} color={C.chalk} position={[0, 1.6, -4.1]} ink={false} shadow={false} />
      <Box args={[0.2, 3.2, 8]} color={C.chalk} position={[-4.1, 1.6, 0]} ink={false} shadow={false} />
      <Box args={[0.2, 3.2, 8]} color={C.chalk} position={[4.1, 1.6, 0]} ink={false} shadow={false} />
      <mesh position={[-3.99, 1.65, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[6.6, 2.9]} />
        <meshBasicMaterial map={tex.mural} toneMapped={false} />
      </mesh>
      {[-1.9, 1.9].map((z) => (
        <group key={z} position={[3.99, 1.55, z]} rotation={[0, -Math.PI / 2, 0]}>
          <mesh>
            <planeGeometry args={[2.2, 1.6]} />
            <meshBasicMaterial map={tex.outside} toneMapped={false} />
          </mesh>
          <Box args={[2.3, 0.07, 0.06]} color={INK} position={[0, 0.82, 0.02]} ink={false} shadow={false} />
          <Box args={[2.3, 0.1, 0.14]} color={INK} position={[0, -0.82, 0.04]} ink={false} shadow={false} />
          <Box args={[0.07, 1.7, 0.06]} color={INK} position={[-1.12, 0, 0.02]} ink={false} shadow={false} />
          <Box args={[0.07, 1.7, 0.06]} color={INK} position={[1.12, 0, 0.02]} ink={false} shadow={false} />
          <Box args={[0.05, 1.6, 0.05]} color={INK} position={[0, 0, 0.02]} ink={false} shadow={false} />
        </group>
      ))}
      {/* split AC on the back wall, as in the real room */}
      <Box args={[1.0, 0.3, 0.24]} color={C.white} position={[-2.6, 2.75, -3.86]} ink={0.012} shadow={false} />

      {/* front wall with the doorway */}
      <Box args={[3.4, 3.2, 0.2]} color={C.chalk} position={[-2.3, 1.6, 4.1]} ink={false} shadow={false} />
      <Box args={[3.4, 3.2, 0.2]} color={C.chalk} position={[2.3, 1.6, 4.1]} ink={false} shadow={false} />
      <Box args={[1.2, 0.9, 0.2]} color={C.chalk} position={[0, 2.75, 4.1]} ink={false} shadow={false} />
      {/* outside: sign, pavement, mural-yellow upper floor */}
      <mesh position={[0, 2.75, 4.21]}>
        <planeGeometry args={[3.0, 0.38]} />
        <meshBasicMaterial map={tex.sign} toneMapped={false} />
      </mesh>
      <Box args={[8, 1.6, 0.22]} color={C.mural} position={[0, 4.0, 4.1]} ink={0.02} shadow={false} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 8]}>
        <planeGeometry args={[14, 8]} />
        <Toon color="#E2DACB" />
      </mesh>
    </group>
  );
}

function Door({ progress }: { progress: MotionValue<number> }) {
  const hinge = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!hinge.current) return;
    const t = range(progress.get(), 0.02, 0.16);
    hinge.current.rotation.y = (1 - Math.pow(1 - t, 3)) * 1.75;
  });
  return (
    <group ref={hinge} position={[-0.6, 0, 4.06]}>
      <Box args={[1.2, 2.3, 0.07]} color={INK} position={[0.6, 1.15, 0]} ink={false} />
      <mesh position={[0.6, 1.2, 0.04]}>
        <planeGeometry args={[0.95, 1.95]} />
        <meshBasicMaterial color="#FFEFD2" toneMapped={false} />
      </mesh>
      <mesh position={[0.6, 1.45, 0.05]}>
        <planeGeometry args={[0.5, 0.22]} />
        <meshBasicMaterial color="#EE7A2C" toneMapped={false} />
      </mesh>
      <Box args={[0.05, 0.32, 0.05]} color={C.mural} position={[1.05, 1.05, 0.07]} ink={0.008} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* The brew bar                                                        */
/* ------------------------------------------------------------------ */
function BrewBar({ board }: { board: THREE.Texture }) {
  return (
    <group position={[0.6, 0, -3.35]}>
      <Box args={[4.2, 1.05, 0.8]} color={C.white} position={[0, 0.525, 0]} />
      <Box args={[4.2, 0.9, 0.02]} color={C.mural} position={[0, 0.5, 0.41]} ink={false} />
      <Box args={[4.4, 0.06, 0.9]} color={C.wood} position={[0, 1.08, 0]} />

      {/* espresso machine */}
      <group position={[-0.5, 1.11, -0.12]}>
        <Box args={[0.95, 0.5, 0.5]} color={C.steel} position={[0, 0.25, 0]} />
        <Box args={[0.95, 0.06, 0.52]} color="#2E2C2A" position={[0, 0.53, 0]} ink={0.01} />
        <Box args={[0.8, 0.03, 0.2]} color="#2E2C2A" position={[0, 0.02, 0.3]} ink={0.01} />
        {[-0.22, 0.22].map((x) => (
          <group key={x} position={[x, 0.2, 0.27]}>
            <mesh>
              <cylinderGeometry args={[0.06, 0.06, 0.08, 12]} />
              <Toon color="#7D8288" />
            </mesh>
            <Box args={[0.04, 0.04, 0.2]} color={INK} position={[0, -0.05, 0.12]} ink={false} />
          </group>
        ))}
        {[-0.3, -0.12, 0.06, 0.24].map((x) => (
          <mesh key={x} position={[x, 0.6, 0]}>
            <cylinderGeometry args={[0.05, 0.04, 0.08, 12]} />
            <Toon color={C.white} />
            <Ink w={0.006} />
          </mesh>
        ))}
      </group>

      {/* grinder */}
      <group position={[-1.45, 1.11, -0.1]}>
        <Box args={[0.28, 0.36, 0.3]} color="#2E2C2A" position={[0, 0.18, 0]} ink={0.01} />
        <mesh position={[0, 0.48, 0]}>
          <cylinderGeometry args={[0.15, 0.06, 0.26, 12]} />
          <Toon color="#9C6A3A" transparent opacity={0.85} />
          <Ink w={0.008} />
        </mesh>
      </group>

      {/* cake display with Biscoff cheesecake */}
      <group position={[1.15, 1.11, 0]}>
        <mesh position={[0, 0.24, 0]}>
          <boxGeometry args={[1.0, 0.46, 0.6]} />
          <meshBasicMaterial color="#EAF6FA" transparent opacity={0.28} depthWrite={false} />
          <Ink w={0.01} />
        </mesh>
        {[-0.28, 0, 0.28].map((x) => (
          <group key={x} position={[x, 0.08, 0]}>
            <Box args={[0.2, 0.1, 0.16]} color="#F4E6C8" position={[0, 0, 0]} ink={0.006} />
            <Box args={[0.2, 0.03, 0.16]} color={C.biscoff} position={[0, 0.065, 0]} ink={false} />
          </group>
        ))}
      </group>

      {/* menu board */}
      <mesh position={[0, 2.3, -0.63]}>
        <planeGeometry args={[3.3, 1.13]} />
        <meshBasicMaterial map={board} toneMapped={false} />
      </mesh>

      {/* plant shelf */}
      {[1.55, 2.15].map((y, i) => (
        <group key={y} position={[2.65, y, -0.55]}>
          <Box args={[0.9, 0.04, 0.26]} color={C.wood} position={[0, 0, 0]} ink={0.008} />
          {[-0.28, 0.08, 0.32].map((x, j) => (
            <group key={x} position={[x, 0.1, 0]}>
              <mesh>
                <cylinderGeometry args={[0.07, 0.055, 0.14, 10]} />
                <Toon color={(i + j) % 2 ? C.white : C.terracotta} />
                <Ink w={0.006} />
              </mesh>
              <mesh position={[0, 0.12, 0]}>
                <icosahedronGeometry args={[0.1, 0]} />
                <Toon color={C.leaf} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Seating and pendants                                                */
/* ------------------------------------------------------------------ */
function Chair({ position, rotation }: { position: [number, number, number]; rotation: number }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Box args={[0.42, 0.05, 0.42]} color={C.seat} position={[0, 0.46, 0]} ink={0.01} />
      <Box args={[0.42, 0.42, 0.05]} color={C.seat} position={[0, 0.7, -0.19]} ink={0.01} />
      {[
        [-0.18, -0.18],
        [0.18, -0.18],
        [-0.18, 0.18],
        [0.18, 0.18],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.23, z]}>
          <cylinderGeometry args={[0.015, 0.015, 0.46, 5]} />
          <meshBasicMaterial color={INK} />
        </mesh>
      ))}
    </group>
  );
}

function Fries() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const n = 22;
  useLayoutEffect(() => {
    const rnd = mulberry32(5);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    for (let i = 0; i < n; i++) {
      q.setFromEuler(new THREE.Euler(rnd() * 1.2 - 0.6, rnd() * Math.PI, rnd() * 1.2 - 0.6));
      m.compose(new THREE.Vector3((rnd() - 0.5) * 0.14, 0.06 + rnd() * 0.04, (rnd() - 0.5) * 0.14), q, new THREE.Vector3(1, 1, 1));
      ref.current!.setMatrixAt(i, m);
    }
    ref.current!.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, n]}>
      <boxGeometry args={[0.018, 0.018, 0.13]} />
      <Toon color="#F2C14E" />
    </instancedMesh>
  );
}

function Table({ position, food }: { position: [number, number, number]; food?: boolean }) {
  return (
    <group position={position}>
      <Box args={[0.8, 0.05, 0.8]} color={C.white} position={[0, 0.75, 0]} ink={0.012} />
      <mesh position={[0, 0.37, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.74, 6]} />
        <meshBasicMaterial color={INK} />
      </mesh>
      <mesh position={[0, 0.015, 0]}>
        <cylinderGeometry args={[0.22, 0.24, 0.03, 14]} />
        <meshBasicMaterial color={INK} />
      </mesh>
      <Chair position={[0, 0, -0.55]} rotation={0} />
      <Chair position={[0, 0, 0.55]} rotation={Math.PI} />
      {food && (
        <group position={[0, 0.78, 0]}>
          {/* fries and garlic bread with an espresso, like the guest photo */}
          <group position={[0.14, 0, 0.1]}>
            <mesh position={[0, 0.04, 0]}>
              <cylinderGeometry args={[0.13, 0.09, 0.08, 18, 1, true]} />
              <Toon color={C.white} side={THREE.DoubleSide} />
              <Ink w={0.006} />
            </mesh>
            <Fries />
          </group>
          <Box args={[0.34, 0.02, 0.2]} color={C.white} position={[-0.14, 0.01, -0.14]} ink={0.006} />
          {[-0.24, -0.06].map((x) => (
            <Box key={x} args={[0.12, 0.04, 0.08]} color="#E4B866" position={[x, 0.04, -0.14]} ink={0.005} />
          ))}
          <mesh position={[-0.18, 0.04, 0.18]}>
            <cylinderGeometry args={[0.045, 0.038, 0.08, 14]} />
            <Toon color={C.white} />
            <Ink w={0.005} />
          </mesh>
        </group>
      )}
    </group>
  );
}

function Pendants({ progress }: { progress: MotionValue<number> }) {
  const spots: [number, number][] = [
    [-2.6, -1.9],
    [-2.6, 0.3],
    [-2.6, 2.4],
  ];
  const bulbs = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const lights = useRef<(THREE.PointLight | null)[]>([]);
  const swing = useRef<(THREE.Group | null)[]>([]);
  const dim = useMemo(() => new THREE.Color("#8C8478"), []);
  const lit = useMemo(() => new THREE.Color("#FFE9A8"), []);
  const shade = useMemo(
    () =>
      new THREE.LatheGeometry(
        [new THREE.Vector2(0.03, 0), new THREE.Vector2(0.07, -0.03), new THREE.Vector2(0.24, -0.26), new THREE.Vector2(0.25, -0.27)],
        24,
      ),
    [],
  );

  useFrame(({ clock }) => {
    const p = progress.get();
    spots.forEach((_, i) => {
      const on = range(p, 0.34 + i * 0.04, 0.4 + i * 0.04);
      bulbs.current[i]?.color.copy(dim).lerp(lit, on);
      if (lights.current[i]) lights.current[i]!.intensity = on * 2.2;
      // a little swing as each one switches on
      const g = swing.current[i];
      if (g) g.rotation.z = Math.sin(clock.elapsedTime * 2 + i) * 0.05 * on * (1 - range(p, 0.5, 0.7));
    });
  });

  return (
    <group>
      {spots.map(([x, z], i) => (
        <group key={z} ref={(g) => (swing.current[i] = g)} position={[x, 3.2, z]}>
          <mesh position={[0, -0.45, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.9, 5]} />
            <meshBasicMaterial color={INK} />
          </mesh>
          <mesh geometry={shade} position={[0, -0.88, 0]}>
            <Toon color={C.pendant} side={THREE.DoubleSide} />
            <Ink w={0.012} />
          </mesh>
          <mesh position={[0, -1.12, 0]}>
            <sphereGeometry args={[0.07, 14, 10]} />
            <meshBasicMaterial ref={(m) => (bulbs.current[i] = m)} color="#8C8478" toneMapped={false} />
          </mesh>
          <pointLight
            ref={(l) => (lights.current[i] = l)}
            position={[0, -1.25, 0]}
            color="#FFB867"
            intensity={0}
            distance={3.2}
            decay={1.4}
          />
        </group>
      ))}
    </group>
  );
}

/** The mural's umbrellas pop out of the wall in 3D. */
function ReliefUmbrellas({ progress }: { progress: MotionValue<number> }) {
  const groups = useRef<(THREE.Group | null)[]>([]);
  const items = useMemo(
    () =>
      MURAL_UMBRELLAS.map(([px, py, pr, color]) => ({
        z: 3.3 - (px / 512) * 6.6,
        y: 3.1 - (py / 224) * 2.9,
        r: (pr / 512) * 6.6,
        color,
      })),
    [],
  );
  useFrame(() => {
    const p = progress.get();
    groups.current.forEach((g, i) => {
      if (!g) return;
      const t = range(p, 0.4 + i * 0.05, 0.52 + i * 0.05);
      const k = Math.max(t === 0 ? 0 : easeOutBack(t), 0.001);
      g.scale.set(k, 1, 1);
      g.visible = t > 0;
    });
  });
  return (
    <group>
      {items.map((u, i) => (
        <group key={i} ref={(g) => (groups.current[i] = g)} position={[-3.99, u.y, u.z]} visible={false}>
          <mesh position={[0, u.r * 0.22, 0]}>
            <coneGeometry args={[u.r, u.r * 0.45, 16, 1, false, 0, Math.PI]} />
            <Toon color={u.color} side={THREE.DoubleSide} />
            <Ink w={0.015} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Plant({ position, size = 1 }: { position: [number, number, number]; size?: number }) {
  return (
    <group position={position} scale={size}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.18, 0.5, 14]} />
        <Toon color={C.terracotta} />
        <Ink w={0.012} />
      </mesh>
      {[
        [0, 0.8, 0, 0.36],
        [0.18, 1.1, 0.05, 0.28],
        [-0.15, 1.15, -0.06, 0.26],
        [0.02, 1.42, 0, 0.22],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <icosahedronGeometry args={[r, 0]} />
          <Toon color={C.leaf} />
          <Ink w={0.012} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Camera walk                                                         */
/* ------------------------------------------------------------------ */
function Walker({ progress, compact }: { progress: MotionValue<number>; compact: boolean }) {
  const { pos, look } = useMemo(
    () => ({
      pos: new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(0, 1.6, 9.2),
          new THREE.Vector3(0, 1.6, 5.2),
          new THREE.Vector3(0.2, 1.65, 2.6),
          new THREE.Vector3(2.3, 1.75, 0.9),
          new THREE.Vector3(2.0, 1.75, 0.1),
          new THREE.Vector3(0.7, 1.6, -1.2),
        ],
        false,
        "centripetal",
      ),
      look: new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(0, 1.5, 4),
          new THREE.Vector3(0, 1.45, 0),
          new THREE.Vector3(-2, 1.45, -0.5),
          new THREE.Vector3(-4, 1.55, -0.2),
          new THREE.Vector3(-0.4, 1.5, -4),
          new THREE.Vector3(0.6, 1.45, -4),
        ],
        false,
        "centripetal",
      ),
    }),
    [],
  );
  const target = useMemo(() => new THREE.Vector3(), []);
  const back = useMemo(() => new THREE.Vector3(), []);
  const smooth = useRef(0);

  useFrame(({ camera, pointer }, dt) => {
    // ease toward the scroll position so the walk feels like steps, not a scrub
    smooth.current += (progress.get() - smooth.current) * (1 - Math.exp(-dt * 6));
    const p = smooth.current;
    // linger at each of the three stops: the walk slows around 1/6, 1/2 and 5/6 of the way
    const t = clamp01(p + (Math.sin(p * Math.PI * 6) / (Math.PI * 6)) * 0.6);
    pos.getPoint(t, camera.position);
    if (compact) camera.position.x *= 0.6;
    look.getPoint(t, target);
    if (compact) {
      // phones: step back a little and aim lower, so the room sits above the story card
      back.copy(target).sub(camera.position).setY(0).normalize();
      camera.position.addScaledVector(back, -1.3);
      target.y -= 0.55;
    }
    target.x += pointer.x * 0.35;
    target.y += pointer.y * 0.2;
    camera.lookAt(target);
  });
  return null;
}

export default function InteriorScene({ progress, compact }: { progress: MotionValue<number>; compact: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const invalidateRef = useRef<() => void>(() => undefined);
  const frameloop = useFrameloop(true, wrap, invalidateRef);
  const fontsReady = useFontsReady();
  const tex = useTextures(fontsReady);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        shadows
        flat
        frameloop={frameloop}
        dpr={compact ? [1, 1.5] : [1, 1.75]}
        camera={{ position: [0, 1.6, 9.2], fov: compact ? 62 : 50, near: 0.05, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ invalidate }) => {
          invalidateRef.current = invalidate;
        }}
      >
        <hemisphereLight args={["#FFFBF2", "#E6DAC4", 1.7]} />
        <directionalLight position={[-1, 4, 10]} intensity={0.9} />
        <directionalLight
          position={[6, 6, 2]}
          intensity={1.5}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0006}
          shadow-camera-left={-5}
          shadow-camera-right={5}
          shadow-camera-top={5}
          shadow-camera-bottom={-5}
        />
        <Room tex={tex} />
        <Door progress={progress} />
        <ReliefUmbrellas progress={progress} />
        <Pendants progress={progress} />
        <BrewBar board={tex.board} />
        <Table position={[-2.6, 0, -1.9]} />
        <Table position={[-2.6, 0, 0.3]} food />
        <Table position={[-2.6, 0, 2.4]} />
        <Table position={[2.9, 0, -1.6]} />
        <Table position={[2.9, 0, 1.9]} />
        <Plant position={[-3.5, 0, -3.5]} size={1.1} />
        <Plant position={[3.45, 0, 3.4]} />
        <Plant position={[-1.0, 0, 4.7]} size={0.7} />
        <Plant position={[1.0, 0, 4.7]} size={0.7} />
        <Walker progress={progress} compact={compact} />
      </Canvas>
    </div>
  );
}

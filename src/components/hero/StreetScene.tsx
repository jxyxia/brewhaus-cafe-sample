import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { Box, INK, Ink, Toon, canvasTexture, easeOutBack, mulberry32, useFrameloop } from "@/components/three/toon";
import { drawMural } from "@/components/three/mural";

/* ------------------------------------------------------------------ */
/* Palette (from the café's mural, pendants and window bougainvillea) */
/* ------------------------------------------------------------------ */
const C = {
  chalk: "#F7F3EA",
  white: "#FFFFFF",
  pave: "#ECE5D6",
  road: "#4A4642",
  mural: "#F6CE3B",
  pendant: "#EE7A2C",
  brick: "#E5432F",
  sky: "#4BA3E3",
  bloom: "#E8559A",
  leaf: "#3E8E5A",
  terracotta: "#C9673E",
  biscoff: "#B9773A",
};

const Still = createContext(false);


/* ------------------------------------------------------------------ */
/* Pop-up-book entrance: each piece springs up from the page          */
/* ------------------------------------------------------------------ */
type PopProps = {
  delay: number;
  axis?: "y" | "z" | "xz" | "all";
  children: ReactNode;
  position?: [number, number, number];
  rotation?: [number, number, number];
};

function Pop({ delay, axis = "y", children, position, rotation }: PopProps) {
  const ref = useRef<THREE.Group>(null);
  const still = useContext(Still);
  const start = useRef<number | null>(null);

  useFrame(({ clock }) => {
    const g = ref.current;
    if (!g) return;
    if (still) {
      g.scale.set(1, 1, 1);
      g.visible = true;
      return;
    }
    if (start.current === null) start.current = clock.elapsedTime;
    const t = THREE.MathUtils.clamp((clock.elapsedTime - start.current - delay) / 0.75, 0, 1);
    const k = Math.max(t === 0 ? 0 : easeOutBack(t), 0.001);
    if (axis === "y") g.scale.set(1, k, 1);
    else if (axis === "z") g.scale.set(1, 1, k);
    else if (axis === "xz") g.scale.set(k, 1, k);
    else g.scale.setScalar(k);
    g.visible = t > 0;
  });

  return (
    <group ref={ref} position={position} rotation={rotation} visible={still}>
      {children}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Painted textures                                                    */
/* ------------------------------------------------------------------ */
function useTextures(fontsReady: boolean) {
  return useMemo(() => {
    const display = '"Bricolage Grotesque", system-ui, sans-serif';

    const sign = canvasTexture(1024, 128, (ctx) => {
      ctx.fillStyle = INK;
      ctx.fillRect(0, 0, 1024, 128);
      ctx.fillStyle = C.chalk;
      ctx.font = `800 74px ${display}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "8px";
      ctx.fillText("BREW HAUS CAFÉ", 512, 68);
      ctx.fillStyle = C.mural;
      [70, 954].forEach((x) => {
        ctx.beginPath();
        ctx.arc(x, 64, 12, 0, Math.PI * 2);
        ctx.fill();
      });
    });

    const open = canvasTexture(128, 64, (ctx) => {
      ctx.fillStyle = C.pendant;
      ctx.fillRect(0, 0, 128, 64);
      ctx.fillStyle = C.white;
      ctx.font = `800 34px ${display}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("OPEN", 64, 35);
    });

    const stripes = canvasTexture(256, 32, (ctx) => {
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = i % 2 ? C.chalk : C.pendant;
        ctx.fillRect(i * 32, 0, 32, 32);
      }
    });

    const tiles = canvasTexture(512, 256, (ctx) => {
      ctx.fillStyle = C.pave;
      ctx.fillRect(0, 0, 512, 256);
      ctx.strokeStyle = "rgba(23,19,15,0.09)";
      ctx.lineWidth = 2;
      for (let x = 0; x <= 512; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 256);
        ctx.stroke();
      }
      for (let y = 0; y <= 256; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(512, y);
        ctx.stroke();
      }
    });

    // the café's real mural (a yellow café street with red and blue umbrellas), seen through the window
    const mural = canvasTexture(512, 224, (ctx) => drawMural(ctx, 1, true));

    // Biscoff latte top: crumb ring, milk foam, spiced centre
    const latte = canvasTexture(256, 256, (ctx) => {
      ctx.fillStyle = "#EAD6B6";
      ctx.beginPath();
      ctx.arc(128, 128, 128, 0, Math.PI * 2);
      ctx.fill();
      const foam = ctx.createRadialGradient(128, 128, 10, 128, 128, 100);
      foam.addColorStop(0, "#FBF3E4");
      foam.addColorStop(1, "#F1E2C8");
      ctx.fillStyle = foam;
      ctx.beginPath();
      ctx.arc(128, 128, 98, 0, Math.PI * 2);
      ctx.fill();
      const rnd = mulberry32(7);
      for (let i = 0; i < 140; i++) {
        const a = rnd() * Math.PI * 2;
        const r = rnd() < 0.7 ? 96 + rnd() * 30 : rnd() * 40;
        ctx.fillStyle = rnd() > 0.5 ? C.biscoff : "#8E5524";
        ctx.beginPath();
        ctx.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 2 + rnd() * 4, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    return { sign, open, stripes, tiles, mural, latte };
    // repaint once the web fonts have loaded so the sign uses the brand face
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fontsReady]);
}

/* ------------------------------------------------------------------ */
/* Street pieces                                                       */
/* ------------------------------------------------------------------ */

function Ground({
  tiles,
  onPoint,
}: {
  tiles: THREE.Texture;
  onPoint: (e: ThreeEvent<PointerEvent>, tap: boolean) => void;
}) {
  return (
    <group>
      <Box args={[6.6, 0.42, 3.1]} color={C.pave} position={[0, -0.21, -0.25]} ink={0.03} />
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.003, -0.25]}
        receiveShadow
        onPointerMove={(e) => onPoint(e, false)}
        onPointerDown={(e) => onPoint(e, true)}
      >
        <planeGeometry args={[6.6, 3.1]} />
        <Toon map={tiles} />
      </mesh>
      <Box args={[6.6, 0.3, 1.3]} color={C.road} position={[0, -0.27, 1.95]} ink={0.03} />
      {[0, 1, 2, 3].map((i) => (
        <Box
          key={i}
          args={[0.2, 0.012, 0.95]}
          color="#F3EFE6"
          position={[1.75 + i * 0.36, -0.114, 1.95]}
          ink={false}
          shadow={false}
        />
      ))}
      {[-2.7, -1.6, -0.5].map((x) => (
        <Box key={x} args={[0.55, 0.012, 0.06]} color="#F3EFE6" position={[x, -0.114, 1.95]} ink={false} shadow={false} />
      ))}
    </group>
  );
}

function Pendant({ x }: { x: number }) {
  const shade = useMemo(
    () =>
      new THREE.LatheGeometry(
        [
          new THREE.Vector2(0.02, 0),
          new THREE.Vector2(0.05, -0.02),
          new THREE.Vector2(0.15, -0.16),
          new THREE.Vector2(0.16, -0.17),
        ],
        20,
      ),
    [],
  );
  return (
    <group position={[x, 1.32, -0.37]}>
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[0.006, 0.006, 0.12, 6]} />
        <meshBasicMaterial color={INK} />
      </mesh>
      <mesh geometry={shade} position={[0, -0.12, 0]}>
        <Toon color={C.pendant} side={THREE.DoubleSide} />
        <Ink w={0.012} />
      </mesh>
      <mesh position={[0, -0.27, 0]}>
        <sphereGeometry args={[0.045, 16, 12]} />
        <meshBasicMaterial color="#FFF1C2" />
      </mesh>
    </group>
  );
}

function Bougainvillea() {
  const { flowers, leaves } = useMemo(() => {
    const rnd = mulberry32(42);
    const flowers: THREE.Matrix4[] = [];
    const leaves: THREE.Matrix4[] = [];
    const add = (list: THREE.Matrix4[], x: number, y: number, z: number, s: number) =>
      list.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(s, s, s)));
    // window box on the first floor, spilling over
    for (let i = 0; i < 70; i++) {
      const x = -1.6 + (rnd() - 0.5) * 1.0;
      const drop = rnd() < 0.35 ? rnd() * 0.55 : 0;
      const y = 2.12 + rnd() * 0.18 - drop;
      const z = -0.27 + (rnd() - 0.3) * 0.18;
      add(rnd() < 0.62 ? flowers : leaves, x, y, z, 0.045 + rnd() * 0.035);
    }
    // climber up the left corner of the building
    for (let i = 0; i < 120; i++) {
      const t = rnd();
      const y = 0.1 + t * 2.9;
      const spread = 0.12 + Math.sin(t * Math.PI) * 0.22;
      const x = -2.62 + (rnd() - 0.5) * spread;
      const z = -0.42 + (rnd() - 0.5) * 0.2;
      add(rnd() < 0.55 ? flowers : leaves, x, y, z, 0.05 + rnd() * 0.045);
    }
    return { flowers, leaves };
  }, []);

  const fRef = useRef<THREE.InstancedMesh>(null);
  const lRef = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    flowers.forEach((m, i) => fRef.current!.setMatrixAt(i, m));
    leaves.forEach((m, i) => lRef.current!.setMatrixAt(i, m));
    fRef.current!.instanceMatrix.needsUpdate = true;
    lRef.current!.instanceMatrix.needsUpdate = true;
  }, [flowers, leaves]);

  return (
    <group>
      <instancedMesh ref={fRef} args={[undefined, undefined, flowers.length]} castShadow>
        <icosahedronGeometry args={[1, 0]} />
        <Toon color={C.bloom} />
      </instancedMesh>
      <instancedMesh ref={lRef} args={[undefined, undefined, leaves.length]} castShadow>
        <icosahedronGeometry args={[1, 0]} />
        <Toon color={C.leaf} />
      </instancedMesh>
    </group>
  );
}

function Building({ tex }: { tex: ReturnType<typeof useTextures> }) {
  return (
    <group>
      <Pop delay={0.15}>
        {/* ground floor (the café) */}
        <Box args={[4.2, 1.8, 1.4]} color={C.chalk} position={[-0.5, 0.9, -1.1]} ink={0.03} />
        {/* upper floor, mural yellow */}
        <Box args={[4.4, 0.1, 1.55]} color={C.white} position={[-0.5, 1.84, -1.08]} />
        <Box args={[4.2, 1.2, 1.4]} color={C.mural} position={[-0.5, 2.48, -1.1]} ink={0.03} />
        <Box args={[4.4, 0.14, 1.55]} color={C.chalk} position={[-0.5, 3.12, -1.08]} />
        {/* a Mumbai rooftop water tank */}
        <mesh position={[0.9, 3.4, -1.35]} castShadow>
          <cylinderGeometry args={[0.24, 0.26, 0.42, 16]} />
          <Toon color="#2E2C2A" />
          <Ink w={0.015} />
        </mesh>

        {/* upper windows with open blue shutters */}
        {[-1.6, 0.55].map((x) => (
          <group key={x} position={[x, 2.5, -0.38]}>
            <Box args={[0.6, 0.72, 0.04]} color="#BFE0F2" position={[0, 0, 0]} ink={0.012} shadow={false} />
            <Box args={[0.3, 0.74, 0.04]} color={C.sky} position={[-0.43, 0, 0.1]} rotation={[0, 0.65, 0]} ink={0.012} />
            <Box args={[0.3, 0.74, 0.04]} color={C.sky} position={[0.43, 0, 0.1]} rotation={[0, -0.65, 0]} ink={0.012} />
          </group>
        ))}
        <Box args={[0.95, 0.14, 0.22]} color={C.terracotta} position={[-1.6, 2.06, -0.3]} ink={0.012} />

        {/* shop window: the café's mural, lit by pendants */}
        <mesh position={[-1.25, 0.75, -0.395]}>
          <planeGeometry args={[2.3, 1.0]} />
          <meshBasicMaterial map={tex.mural} toneMapped={false} />
        </mesh>
        <Box args={[2.4, 0.06, 0.08]} color={INK} position={[-1.25, 1.27, -0.37]} ink={false} />
        <Box args={[2.4, 0.08, 0.12]} color={INK} position={[-1.25, 0.23, -0.36]} ink={false} />
        <Box args={[0.06, 1.06, 0.08]} color={INK} position={[-2.42, 0.75, -0.37]} ink={false} />
        <Box args={[0.06, 1.06, 0.08]} color={INK} position={[-0.08, 0.75, -0.37]} ink={false} />
        <Box args={[0.04, 1.0, 0.06]} color={INK} position={[-1.25, 0.75, -0.37]} ink={false} />
        <Pendant x={-1.85} />
        <Pendant x={-0.65} />

        {/* door, open sign, step */}
        <Box args={[0.82, 1.38, 0.06]} color={INK} position={[0.55, 0.69, -0.38]} ink={false} />
        <mesh position={[0.55, 0.69, -0.345]}>
          <planeGeometry args={[0.64, 1.2]} />
          <meshBasicMaterial color="#FFEFD2" toneMapped={false} />
        </mesh>
        <mesh position={[0.55, 0.98, -0.33]}>
          <planeGeometry args={[0.34, 0.17]} />
          <meshBasicMaterial map={tex.open} toneMapped={false} />
        </mesh>
        <Box args={[0.04, 0.2, 0.04]} color={C.mural} position={[0.8, 0.62, -0.32]} ink={0.008} />
        <Box args={[1.0, 0.06, 0.32]} color="#D9D0BF" position={[0.55, 0.03, -0.24]} ink={0.012} />

        {/* pots either side of the door */}
        {[0.0, 1.12].map((x) => (
          <group key={x} position={[x, 0, -0.22]}>
            <mesh position={[0, 0.13, 0]} castShadow>
              <cylinderGeometry args={[0.13, 0.1, 0.26, 14]} />
              <Toon color={C.terracotta} />
              <Ink w={0.012} />
            </mesh>
            <mesh position={[0, 0.38, 0]} castShadow>
              <icosahedronGeometry args={[0.2, 1]} />
              <Toon color={C.leaf} />
              <Ink w={0.012} />
            </mesh>
          </group>
        ))}

        <Bougainvillea />
      </Pop>

      {/* signboard */}
      <Pop delay={0.45} axis="all" position={[-0.05, 1.56, -0.33]}>
        <Box args={[2.9, 0.4, 0.08]} color={INK} position={[0, 0, 0]} ink={false} />
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[2.82, 0.34]} />
          <meshBasicMaterial map={tex.sign} toneMapped={false} />
        </mesh>
      </Pop>

      {/* striped awning unrolls from the wall */}
      <Pop delay={0.6} axis="z" position={[-1.25, 1.32, -0.4]}>
        <mesh position={[0, -0.13, 0.32]} rotation={[0.42, 0, 0]} castShadow>
          <boxGeometry args={[2.55, 0.03, 0.7]} />
          <Toon map={tex.stripes} />
          <Ink w={0.014} />
        </mesh>
        <mesh position={[0, -0.33, 0.64]} castShadow>
          <boxGeometry args={[2.55, 0.14, 0.03]} />
          <Toon map={tex.stripes} />
          <Ink w={0.012} />
        </mesh>
      </Pop>

      {/* street lamp */}
      <Pop delay={0.5} position={[-3.0, 0, 1.12]}>
        <mesh position={[0, 1.25, 0]} castShadow>
          <cylinderGeometry args={[0.035, 0.05, 2.5, 8]} />
          <Toon color="#2E2C2A" />
          <Ink w={0.012} />
        </mesh>
        <mesh position={[0.18, 2.48, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 0.38, 6]} />
          <Toon color="#2E2C2A" />
        </mesh>
        <mesh position={[0.34, 2.4, 0]}>
          <coneGeometry args={[0.12, 0.14, 12]} />
          <Toon color="#2E2C2A" />
          <Ink w={0.01} />
        </mesh>
        <mesh position={[0.34, 2.31, 0]}>
          <sphereGeometry args={[0.05, 12, 8]} />
          <meshBasicMaterial color="#FFF1C2" />
        </mesh>
      </Pop>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Café tables with red and blue umbrellas (like the mural)            */
/* ------------------------------------------------------------------ */
function useUmbrellaGeometry(color: string) {
  return useMemo(() => {
    const g = new THREE.ConeGeometry(0.82, 0.3, 8, 1, true).toNonIndexed();
    const pos = g.getAttribute("position");
    const colors = new Float32Array(pos.count * 3);
    const a = new THREE.Color(color);
    const b = new THREE.Color("#FBF8F1");
    for (let i = 0; i < pos.count; i += 3) {
      // colour each triangle by the angle of its centre
      const cx = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
      const cz = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
      const seg = Math.floor(((Math.atan2(cz, cx) + Math.PI) / (Math.PI * 2)) * 8);
      const c = seg % 2 ? b : a;
      for (let k = 0; k < 3; k++) colors.set([c.r, c.g, c.b], (i + k) * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, [color]);
}

function Chair({ position, rotation }: { position: [number, number, number]; rotation: number }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.04, 16]} />
        <Toon color="#E3CFA4" />
        <Ink w={0.01} />
      </mesh>
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.1, 0.2, Math.sin(a) * 0.1]}>
            <cylinderGeometry args={[0.012, 0.012, 0.4, 5]} />
            <meshBasicMaterial color={INK} />
          </mesh>
        );
      })}
      <mesh position={[0, 0.58, -0.13]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.13, 0.016, 6, 16, Math.PI]} />
        <meshBasicMaterial color={INK} />
      </mesh>
    </group>
  );
}

function Table({
  position,
  color,
  delay,
  children,
}: {
  position: [number, number, number];
  color: string;
  delay: number;
  children?: ReactNode;
}) {
  const canopy = useUmbrellaGeometry(color);
  return (
    <group position={position}>
      <Pop delay={delay}>
        <mesh position={[0, 0.015, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.2, 0.03, 16]} />
          <meshBasicMaterial color={INK} />
        </mesh>
        <mesh position={[0, 0.31, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.6, 6]} />
          <meshBasicMaterial color={INK} />
        </mesh>
        <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.34, 0.34, 0.04, 24]} />
          <Toon color={C.white} />
          <Ink w={0.012} />
        </mesh>
        <mesh position={[0, 1.3, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 1.4, 6]} />
          <meshBasicMaterial color={INK} />
        </mesh>
        <Chair position={[-0.42, 0, 0.12]} rotation={Math.PI / 2 + 0.3} />
        <Chair position={[0.42, 0, 0.12]} rotation={-Math.PI / 2 - 0.3} />
        {children}
      </Pop>
      <Pop delay={delay + 0.2} axis="xz" position={[0, 1.88, 0]}>
        <mesh geometry={canopy} castShadow>
          <Toon vertexColors side={THREE.DoubleSide} />
          <Ink w={0.014} />
        </mesh>
        <mesh position={[0, 0.17, 0]}>
          <sphereGeometry args={[0.035, 10, 8]} />
          <Toon color={color} />
        </mesh>
      </Pop>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* The Biscoff Velvet Latte                                            */
/* ------------------------------------------------------------------ */
function BiscoffLatte({ latte, label }: { latte: THREE.Texture; label: ReactNode }) {
  const still = useContext(Still);
  const puffs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    if (still) return;
    const t = clock.elapsedTime;
    puffs.current.forEach((m, i) => {
      if (!m) return;
      const p = (t * 0.42 + i / 3) % 1;
      m.position.set(Math.sin(p * 6 + i * 2) * 0.03, 0.22 + p * 0.36, 0);
      const s = Math.sin(p * Math.PI) * (0.6 + i * 0.12);
      m.scale.setScalar(Math.max(s, 0.001));
    });
  });

  return (
    <group position={[-0.05, 0.64, 0.08]}>
      <mesh position={[0, 0.012, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.19, 0.15, 0.024, 28]} />
        <Toon color={C.white} />
        <Ink w={0.008} />
      </mesh>
      <mesh position={[0, 0.1, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.074, 0.15, 28]} />
        <Toon color={C.white} />
        <Ink w={0.008} />
      </mesh>
      <mesh position={[0, 0.177, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.094, 32]} />
        <meshBasicMaterial map={latte} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.172, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.1, 0.017, 8, 28]} />
        <Toon color={C.biscoff} />
      </mesh>
      <mesh position={[0.112, 0.1, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.042, 0.013, 8, 14, Math.PI]} />
        <Toon color={C.white} />
        <Ink w={0.006} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => (puffs.current[i] = m)} position={[0, 0.3 + i * 0.12, 0]} scale={still ? 0.7 - i * 0.15 : 0.001}>
          <icosahedronGeometry args={[0.055, 1]} />
          <Toon color={C.white} />
          <Ink w={0.006} />
        </mesh>
      ))}
      <Html position={[0, 0.62, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
        {label}
      </Html>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Pigeons (a nod to Kabutar Khana, around the corner)                 */
/* ------------------------------------------------------------------ */
type BirdState = "idle" | "flee" | "circle" | "land";
type Bird = {
  home: THREE.Vector3;
  heading: number;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  away: THREE.Vector3;
  state: BirdState;
  t: number;
  phase: number;
  orbit: number;
};

/** Where each pigeon sits: [x, z, heading]. */
const HOMES: [number, number, number][] = [
  [-0.9, 0.95, 0.6],
  [-0.45, 0.4, 2.2],
  [-0.1, 1.1, 4.0],
  [0.3, 0.7, 1.1],
  [0.75, 1.05, 5.3],
  [0.95, 0.3, 3.3],
  [-1.2, 0.25, 0.4],
  [1.65, 1.12, 2.6],
  [-2.55, 1.0, 5.6],
];

function Pigeon({ setRefs }: { setRefs: (g: THREE.Group | null, head: THREE.Group | null, wl: THREE.Group | null, wr: THREE.Group | null) => void }) {
  const g = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const wl = useRef<THREE.Group>(null);
  const wr = useRef<THREE.Group>(null);
  useLayoutEffect(() => setRefs(g.current, head.current, wl.current, wr.current), [setRefs]);
  const grey = "#9AA0AE";
  return (
    <group ref={g}>
      <group scale={0.8}>
      <mesh position={[0, 0.1, 0]} scale={[0.075, 0.066, 0.12]} castShadow>
        <sphereGeometry args={[1, 14, 10]} />
        <Toon color={grey} />
        <Ink w={0.08} />
      </mesh>
      <mesh position={[0, 0.135, 0.065]} scale={[0.058, 0.05, 0.05]}>
        <sphereGeometry args={[1, 12, 8]} />
        <Toon color="#6E9A8C" />
      </mesh>
      <mesh position={[0, 0.095, -0.15]} rotation={[-0.25, 0, 0]}>
        <boxGeometry args={[0.07, 0.014, 0.09]} />
        <Toon color="#4B5160" />
      </mesh>
      <group ref={head} position={[0, 0.17, 0.1]}>
        <mesh castShadow>
          <sphereGeometry args={[0.043, 12, 10]} />
          <Toon color="#7C8494" />
          <Ink w={0.006} />
        </mesh>
        <mesh position={[0, -0.006, 0.048]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.011, 0.03, 6]} />
          <Toon color="#EADBC4" />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.03, 0.012, 0.025]}>
            <sphereGeometry args={[0.008, 6, 6]} />
            <meshBasicMaterial color="#E8562A" />
          </mesh>
        ))}
      </group>
      {[-1, 1].map((s) => (
        <group key={s} ref={s < 0 ? wl : wr} position={[s * 0.055, 0.13, -0.01]}>
          <mesh position={[s * 0.07, 0, -0.01]}>
            <boxGeometry args={[0.14, 0.012, 0.13]} />
            <Toon color="#868C9C" />
            <Ink w={0.005} />
          </mesh>
        </group>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={`l${s}`} position={[s * 0.025, 0.02, 0.01]}>
          <cylinderGeometry args={[0.006, 0.006, 0.04, 4]} />
          <meshBasicMaterial color="#D46B5A" />
        </mesh>
      ))}
      </group>
    </group>
  );
}

type FlockHandle = { scatter: (from: THREE.Vector3, force: boolean) => boolean };

function Flock({ handle }: { handle: React.MutableRefObject<FlockHandle | null> }) {
  const still = useContext(Still);
  const birds = useMemo<Bird[]>(
    () =>
      HOMES.map(([x, z, h], i) => {
        const home = new THREE.Vector3(x, 0, z);
        return {
          home,
          heading: h,
          pos: home.clone(),
          vel: new THREE.Vector3(),
          away: new THREE.Vector3(),
          state: "idle" as BirdState,
          t: 0,
          phase: i * 1.37,
          orbit: (i / HOMES.length) * Math.PI * 2,
        };
      }),
    [],
  );
  const refs = useRef(
    birds.map(() => ({ g: null as THREE.Group | null, head: null as THREE.Group | null, wl: null as THREE.Group | null, wr: null as THREE.Group | null })),
  );
  const setters = useMemo(
    () =>
      birds.map((_, i) => (g: THREE.Group | null, head: THREE.Group | null, wl: THREE.Group | null, wr: THREE.Group | null) => {
        refs.current[i] = { g, head, wl, wr };
        if (g) {
          g.position.copy(birds[i].home);
          g.rotation.set(0, birds[i].heading, 0);
        }
      }),
    [birds],
  );

  useEffect(() => {
    handle.current = {
      scatter(from, force) {
        const near = birds.some((b) => b.state === "idle" && b.pos.distanceTo(from) < 0.7);
        if (!near && !force) return false;
        birds.forEach((b) => {
          if (b.state !== "idle") return;
          b.away.copy(b.pos).sub(from).setY(0);
          if (b.away.lengthSq() < 1e-4) b.away.set(Math.random() - 0.5, 0, Math.random() - 0.5);
          b.away.normalize();
          b.state = "flee";
          b.t = -Math.random() * 0.25;
          b.vel.set(0, 0.6, 0);
        });
        return true;
      },
    };
  }, [birds, handle]);

  const desired = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }, rawDt) => {
    if (still) return;
    const dt = Math.min(rawDt, 0.05);
    const time = clock.elapsedTime;
    birds.forEach((b, i) => {
      const r = refs.current[i];
      if (!r.g) return;
      b.t += dt;

      if (b.state === "idle") {
        // peck, look around, peck
        const p = (time * 0.8 + b.phase) % 3.2;
        if (r.head) r.head.rotation.x = p < 0.5 ? Math.sin((p / 0.5) * Math.PI) * 1.0 : 0;
        r.g.position.copy(b.home);
        r.g.rotation.set(0, b.heading + Math.sin(time * 0.6 + b.phase) * 0.35, 0);
        if (r.wl) r.wl.rotation.z = 0;
        if (r.wr) r.wr.rotation.z = 0;
        return;
      }

      if (b.t < 0) return; // staggered take-off

      if (b.state === "flee") {
        desired.copy(b.away).multiplyScalar(1.6).setY(2.2).normalize().multiplyScalar(3.0);
        if (b.t > 0.8) {
          b.state = "circle";
          b.t = 0;
        }
      } else if (b.state === "circle") {
        const a = b.orbit + time * 0.85;
        desired
          .set(-0.4 + Math.cos(a) * 2.8, 3.7 + Math.sin(time * 1.3 + b.phase) * 0.25, -0.6 + Math.sin(a) * 2.2)
          .sub(b.pos)
          .multiplyScalar(2.2);
        if (desired.length() > 3) desired.setLength(3);
        if (b.t > 3.2 + (i % 4) * 0.45) {
          b.state = "land";
          b.t = 0;
        }
      } else if (b.state === "land") {
        desired.copy(b.home).sub(b.pos);
        const dist = desired.length();
        if (dist < 0.04) {
          b.state = "idle";
          b.pos.copy(b.home);
          b.vel.set(0, 0, 0);
          return;
        }
        desired.setLength(Math.min(2.6, dist * 2.4 + 0.25));
      }

      b.vel.lerp(desired, 1 - Math.exp(-dt * 3.2));
      b.pos.addScaledVector(b.vel, dt);
      if (b.pos.y < 0) b.pos.y = 0;
      r.g.position.copy(b.pos);
      look.set(b.vel.x, b.vel.y * 0.35, b.vel.z);
      if (look.lengthSq() > 1e-4) r.g.lookAt(look.add(b.pos));

      const gliding = b.state === "land" && b.pos.distanceTo(b.home) < 0.5;
      const flap = gliding ? 0.25 : Math.sin(time * 26 + b.phase) * 0.95 + 0.25;
      if (r.wl) r.wl.rotation.z = -flap;
      if (r.wr) r.wr.rotation.z = flap;
      if (r.head) r.head.rotation.x = 0;
    });
  });

  return (
    <group>
      {birds.map((_, i) => (
        <Pigeon key={i} setRefs={setters[i]} />
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */
function Diorama({
  compact,
  onScatter,
  latteLabel,
  pigeonHint,
}: {
  compact: boolean;
  onScatter: () => void;
  latteLabel: ReactNode;
  pigeonHint: ReactNode;
}) {
  const still = useContext(Still);
  const root = useRef<THREE.Group>(null);
  const flock = useRef<FlockHandle | null>(null);
  const [fontsReady, setFontsReady] = useState(false);
  const tex = useTextures(fontsReady);
  const local = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    let alive = true;
    Promise.all([
      document.fonts.load('800 74px "Bricolage Grotesque"'),
      document.fonts.load("700 26px Caveat"),
    ])
      .catch(() => undefined)
      .then(() => alive && setFontsReady(true));
    return () => {
      alive = false;
    };
  }, []);

  useFrame(({ pointer, clock }) => {
    const g = root.current;
    if (!g || still) return;
    const k = 0.05;
    g.rotation.y += (pointer.x * 0.16 + Math.sin(clock.elapsedTime * 0.25) * 0.04 - g.rotation.y) * k;
    g.rotation.x += (-pointer.y * 0.03 - g.rotation.x) * k;
  });

  const onPoint = (e: ThreeEvent<PointerEvent>, tap: boolean) => {
    if (still || !root.current) return;
    root.current.worldToLocal(local.copy(e.point));
    if (flock.current?.scatter(local, tap)) onScatter();
  };

  return (
    <group ref={root} position={[compact ? 0.05 : 0.3, 0, 0]}>
      <Pop delay={0} axis="all">
        <Ground tiles={tex.tiles} onPoint={onPoint} />
      </Pop>
      <Building tex={tex} />
      <Table position={[-2.3, 0, 0.75]} color={C.brick} delay={0.75} />
      <Table position={[2.3, 0, 0.62]} color={C.sky} delay={0.9}>
        <BiscoffLatte latte={tex.latte} label={latteLabel} />
      </Table>
      <Pop delay={1.1} axis="all">
        <Flock handle={flock} />
        <Html position={[-0.2, 0.15, 1.15]} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
          {pigeonHint}
        </Html>
      </Pop>
    </group>
  );
}

export default function StreetScene({
  compact,
  still,
  onScatter,
  latteLabel,
  pigeonHint,
}: {
  compact: boolean;
  still: boolean;
  onScatter: () => void;
  latteLabel: ReactNode;
  pigeonHint: ReactNode;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const invalidateRef = useRef<() => void>(() => undefined);
  const frameloop = useFrameloop(!still, wrap, invalidateRef);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Still.Provider value={still}>
        <Canvas
          shadows
          flat
          frameloop={frameloop}
          dpr={compact ? [1, 1.5] : [1, 1.8]}
          camera={{ position: compact ? [6.0, 5.2, 12.4] : [6.2, 4.9, 11.6], fov: 30 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ camera, invalidate }) => {
            camera.lookAt(-0.2, 1.25, 0.2);
            invalidateRef.current = invalidate;
            if (still) [50, 400, 1200].forEach((ms) => setTimeout(invalidate, ms));
          }}
        >
          <hemisphereLight args={["#FFFBF2", "#D8CBB2", 1.35]} />
          <directionalLight
            position={[4, 8, 6]}
            intensity={2.1}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0006}
            shadow-camera-left={-5}
            shadow-camera-right={5}
            shadow-camera-top={5}
            shadow-camera-bottom={-5}
          />
          <Diorama compact={compact} onScatter={onScatter} latteLabel={latteLabel} pigeonHint={pigeonHint} />
        </Canvas>
      </Still.Provider>
    </div>
  );
}

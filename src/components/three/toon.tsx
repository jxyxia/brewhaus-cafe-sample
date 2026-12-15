import { useEffect, useState, type MutableRefObject, type RefObject } from "react";
import * as THREE from "three";
import { Outlines } from "@react-three/drei";

/** The ink colour used for every outline, matching the café mural's line work. */
export const INK = "#17130F";

let gradient: THREE.DataTexture | null = null;

/** Three hard light bands: gives the flat, cel-shaded "illustration" look. */
export function toonGradient() {
  if (gradient) return gradient;
  const steps = [150, 205, 255];
  const data = new Uint8Array(steps.length * 4);
  steps.forEach((v, i) => data.set([v, v, v, 255], i * 4));
  gradient = new THREE.DataTexture(data, steps.length, 1, THREE.RGBAFormat);
  gradient.minFilter = THREE.NearestFilter;
  gradient.magFilter = THREE.NearestFilter;
  gradient.generateMipmaps = false;
  gradient.needsUpdate = true;
  return gradient;
}

type ToonProps = {
  color?: string;
  map?: THREE.Texture | null;
  vertexColors?: boolean;
  side?: THREE.Side;
  transparent?: boolean;
  opacity?: number;
};

/** Cel-shaded material. */
export function Toon({ color = "#ffffff", map = null, vertexColors, side, transparent, opacity }: ToonProps) {
  return (
    <meshToonMaterial
      color={color}
      map={map}
      gradientMap={toonGradient()}
      vertexColors={vertexColors}
      side={side}
      transparent={transparent}
      opacity={opacity}
    />
  );
}

/** Ink outline around the parent mesh. */
export function Ink({ w = 0.022 }: { w?: number }) {
  return <Outlines thickness={w} color={INK} />;
}

/** Makes a texture from a 2D canvas drawing. */
export function canvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  draw(ctx);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Runs the render loop only while the canvas is on screen. */
export function useFrameloop(
  animate: boolean,
  wrap: RefObject<HTMLDivElement>,
  invalidateRef: MutableRefObject<() => void>,
) {
  const [loop, setLoop] = useState<"always" | "demand" | "never">(animate ? "always" : "demand");
  useEffect(() => {
    if (!animate || !wrap.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setLoop(entry.isIntersecting ? "always" : "never");
        if (entry.isIntersecting) invalidateRef.current();
      },
      { threshold: 0.01 },
    );
    io.observe(wrap.current);
    return () => io.disconnect();
  }, [animate, wrap, invalidateRef]);
  return loop;
}

/** Overshooting ease used for the pop-up-book entrance. */
export function easeOutBack(x: number) {
  const c1 = 1.9;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

/** Small seeded random generator, so decorations land in the same place every load. */
export function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Cel-shaded, ink-outlined box. */
export function Box({
  args,
  color,
  position,
  rotation,
  ink = true,
  map,
  shadow = true,
}: {
  args: [number, number, number];
  color: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  ink?: boolean | number;
  map?: THREE.Texture;
  shadow?: boolean;
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow={shadow} receiveShadow>
      <boxGeometry args={args} />
      <Toon color={color} map={map ?? null} />
      {ink && <Ink w={typeof ink === "number" ? ink : 0.02} />}
    </mesh>
  );
}

"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { KEY_ROWS, type KeyDef, type KeycapColor } from "@/lib/content/stack";
import { TECH_ICONS } from "@/lib/tech-icons";
import { createLegendTexture, resolveFonts } from "@/components/three/keycap-texture";

export type KeyboardController = { press: (id: string) => void };

type KeyboardSceneProps = {
  active: boolean;
  selectedId: string | null;
  reducedMotion: boolean;
  controllerRef: RefObject<KeyboardController | null>;
  onHover: (key: KeyDef | null) => void;
  onActivate: (key: KeyDef) => void;
  onReady?: () => void;
};

// Geometry, in key units (1u = one letter key).
const GAP = 0.085;
const CAP_H = 0.4;
const TAPER = 0.09;
const RADIUS = 0.075;
const ROW_COUNT = KEY_ROWS.length;
const BOARD_W = 12.5;

const CAP_COLORS: Record<KeycapColor, { cap: string; legend: string; roughness: number }> = {
  graphite: { cap: "#1d1d23", legend: "#dcdce4", roughness: 0.6 },
  dark: { cap: "#0e0e11", legend: "#8d8d99", roughness: 0.66 },
  violet: { cap: "#5432ff", legend: "#ffffff", roughness: 0.48 },
  silver: { cap: "#cfd0d7", legend: "#26262c", roughness: 0.5 },
};

type LaidOutKey = { key: KeyDef; x: number; z: number; row: number; index: number };

const LAYOUT: LaidOutKey[] = (() => {
  const result: LaidOutKey[] = [];
  KEY_ROWS.forEach((row, r) => {
    let cursor = -BOARD_W / 2;
    for (const key of row) {
      result.push({ key, x: cursor + key.width / 2, z: (r - (ROW_COUNT - 1) / 2) * 1, row: r, index: result.length });
      cursor += key.width;
    }
  });
  return result;
})();

function luminance(hex: string) {
  const c = new THREE.Color(hex);
  return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
}

/** Colour a legend takes when hovered/selected: the technology's brand colour. */
function brandColor(key: KeyDef) {
  if (key.color === "violet") return "#ffffff";
  if (key.color === "silver") return "#5432ff";
  if (key.icon && key.icon !== "gmp") {
    const hex = TECH_ICONS[key.icon].hex;
    return luminance(hex) < 0.09 ? "#ffffff" : hex;
  }
  return "#a898ff";
}

/** Rounded box whose top face is inset — the sculpted silhouette of a keycap. */
function createCapGeometry(width: number) {
  const w = width - GAP;
  const d = 1 - GAP;
  const geometry = new RoundedBoxGeometry(w, CAP_H, d, 3, RADIUS);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i);
    const t = (y + CAP_H / 2) / CAP_H;
    const x = position.getX(i);
    const z = position.getZ(i);
    position.setX(i, x - Math.sign(x) * TAPER * t);
    position.setZ(i, z - Math.sign(z) * TAPER * t * 1.1);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function easeOutBack(t: number) {
  const c1 = 1.5;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function Keyboard({
  selectedId,
  reducedMotion,
  controllerRef,
  onHover,
  onActivate,
  fonts,
}: Omit<KeyboardSceneProps, "active" | "onReady"> & { fonts: { sans: string; mono: string } }) {
  const gl = useThree((state) => state.gl);
  const board = useRef<THREE.Group>(null!);
  const keyGroups = useRef<(THREE.Group | null)[]>([]);
  const hovered = useRef<number | null>(null);
  const motion = useRef(
    LAYOUT.map(() => ({ lift: 0, press: 0, glow: 0, tint: 0 })),
  );
  const introStart = useRef<number | null>(reducedMotion ? -100 : null);

  // Shared geometries per key width, shared cap materials per colour.
  const { capGeometries, capMaterials, legendGeometries } = useMemo(() => {
    const widths = [...new Set(LAYOUT.map((k) => k.key.width))];
    const caps = new Map(widths.map((w) => [w, createCapGeometry(w)]));
    const legends = new Map(
      widths.map((w) => {
        const top = w - GAP - TAPER * 2 - RADIUS * 0.6;
        const depth = 1 - GAP - TAPER * 2.2 - RADIUS * 0.6;
        const plane = new THREE.PlaneGeometry(top, depth);
        plane.rotateX(-Math.PI / 2);
        return [w, { plane, top, depth }];
      }),
    );
    const materials = Object.fromEntries(
      (Object.keys(CAP_COLORS) as KeycapColor[]).map((color) => [
        color,
        new THREE.MeshPhysicalMaterial({
          color: CAP_COLORS[color].cap,
          roughness: CAP_COLORS[color].roughness,
          metalness: 0,
          clearcoat: color === "violet" ? 0.6 : 0.15,
          clearcoatRoughness: 0.4,
          sheen: 0.2,
          sheenColor: new THREE.Color("#ffffff"),
          envMapIntensity: color === "silver" ? 0.9 : 0.7,
        }),
      ]),
    ) as Record<KeycapColor, THREE.MeshPhysicalMaterial>;
    return { capGeometries: caps, capMaterials: materials, legendGeometries: legends };
  }, []);

  // One legend texture + material per key.
  const legends = useMemo(
    () =>
      LAYOUT.map(({ key }) => {
        const { top, depth } = legendGeometries.get(key.width)!;
        const texture = createLegendTexture(key, top, depth, fonts);
        const base = new THREE.Color(CAP_COLORS[key.color].legend);
        const brand = new THREE.Color(brandColor(key));
        const material = new THREE.MeshStandardMaterial({
          map: texture,
          emissiveMap: texture,
          emissive: brand,
          emissiveIntensity: 0,
          color: base.clone(),
          transparent: true,
          roughness: 0.5,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
        });
        material.userData = { base, brand };
        return { texture, material };
      }),
    [fonts, legendGeometries],
  );

  useEffect(
    () => () => {
      legends.forEach(({ texture, material }) => {
        texture.dispose();
        material.dispose();
      });
    },
    [legends],
  );
  useEffect(
    () => () => {
      capGeometries.forEach((g) => g.dispose());
      legendGeometries.forEach(({ plane }) => plane.dispose());
      Object.values(capMaterials).forEach((m) => m.dispose());
    },
    [capGeometries, capMaterials, legendGeometries],
  );

  const caseGeometry = useMemo(() => new RoundedBoxGeometry(BOARD_W + 0.6, 0.5, ROW_COUNT + 0.6, 4, 0.18), []);
  useEffect(() => () => caseGeometry.dispose(), [caseGeometry]);

  const press = (index: number) => {
    motion.current[index].press = 1;
  };

  useEffect(() => {
    controllerRef.current = {
      press: (id) => {
        const item = LAYOUT.find((k) => k.key.id === id);
        if (item) press(item.index);
      },
    };
    return () => {
      controllerRef.current = null;
    };
  }, [controllerRef]);

  const selectedIndex = LAYOUT.findIndex((k) => k.key.id === selectedId);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const time = state.clock.elapsedTime;
    if (introStart.current === null) introStart.current = time;

    // Board leans gently toward the pointer.
    const b = board.current;
    b.rotation.x = THREE.MathUtils.damp(b.rotation.x, -state.pointer.y * 0.06, 4, dt);
    b.rotation.z = THREE.MathUtils.damp(b.rotation.z, -state.pointer.x * 0.035, 4, dt);

    for (const { index, x, row } of LAYOUT) {
      const group = keyGroups.current[index];
      if (!group) continue;
      const m = motion.current[index];
      const isHovered = hovered.current === index;
      const isSelected = selectedIndex === index;

      // Intro wave: keys drop in from left to right.
      const delay = (x + BOARD_W / 2) * 0.045 + row * 0.07;
      const t = THREE.MathUtils.clamp((time - introStart.current - delay) / 0.75, 0, 1);
      const drop = (1 - easeOutBack(t)) * 2.2;

      m.lift = THREE.MathUtils.damp(m.lift, isHovered ? 0.09 : 0, 14, dt);
      m.press = THREE.MathUtils.damp(m.press, 0, 9, dt);
      m.glow = THREE.MathUtils.damp(m.glow, isSelected ? 1.15 : isHovered ? 0.45 : 0, 8, dt);
      m.tint = THREE.MathUtils.damp(m.tint, isSelected || isHovered ? 1 : 0, 10, dt);

      group.position.y = CAP_H / 2 + 0.03 + drop + m.lift - m.press * 0.17 - (isSelected ? 0.06 : 0);
      group.visible = t > 0;

      const legend = (group.children[1] as THREE.Mesh).material as THREE.MeshStandardMaterial;
      legend.emissiveIntensity = m.glow;
      legend.color.lerpColors(legend.userData.base, legend.userData.brand, m.tint);
    }
  });

  const handleOver = (index: number) => (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    hovered.current = index;
    gl.domElement.style.cursor = "pointer";
    const key = LAYOUT[index].key;
    onHover(key.info ? key : null);
  };
  const handleOut = (index: number) => () => {
    if (hovered.current !== index) return;
    hovered.current = null;
    gl.domElement.style.cursor = "";
    onHover(null);
  };
  const handleClick = (index: number) => (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta > 8) return;
    press(index);
    onActivate(LAYOUT[index].key);
  };

  return (
    <group ref={board}>
      {/* Case */}
      <mesh position={[0, -0.24, 0]} geometry={caseGeometry}>
        <meshPhysicalMaterial color="#111115" metalness={0.8} roughness={0.34} clearcoat={0.5} clearcoatRoughness={0.3} />
      </mesh>
      {/* Plate */}
      <mesh position={[0, 0.012, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[BOARD_W + 0.1, ROW_COUNT + 0.1]} />
        <meshStandardMaterial color="#0a0a0d" roughness={0.9} />
      </mesh>

      {LAYOUT.map(({ key, x, z, index }) => (
        <group key={key.id} ref={(el) => void (keyGroups.current[index] = el)} position={[x, CAP_H / 2 + 0.03, z]}>
          <mesh
            geometry={capGeometries.get(key.width)}
            material={capMaterials[key.color]}
            onPointerOver={handleOver(index)}
            onPointerOut={handleOut(index)}
            onClick={handleClick(index)}
          />
          <mesh
            geometry={legendGeometries.get(key.width)!.plane}
            material={legends[index].material}
            position={[0, CAP_H / 2 + 0.002, 0]}
            raycast={() => null}
          />
        </group>
      ))}
    </group>
  );
}

/** Soft violet light spill under the board. */
function Underglow() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const ctx = canvas.getContext("2d")!;
    const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    gradient.addColorStop(0, "rgba(110, 80, 255, 0.9)");
    gradient.addColorStop(0.45, "rgba(84, 50, 255, 0.28)");
    gradient.addColorStop(1, "rgba(84, 50, 255, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <mesh position={[0, -0.5, 0.2]} rotation-x={-Math.PI / 2} raycast={() => null}>
      <planeGeometry args={[19, 9]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.55} />
    </mesh>
  );
}

/** Frames the whole board for any canvas aspect ratio. */
function Fit() {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera;
  const size = useThree((state) => state.size);

  useLayoutEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
    // Narrow screens: spend every pixel on the keys.
    const margin = size.width < 700 ? 1.4 : 2.8;
    const distW = (BOARD_W + margin) / 2 / (Math.tan(halfFov) * aspect);
    const distH = 3.1 / Math.tan(halfFov);
    const dist = Math.max(distW, distH);
    const dir = new THREE.Vector3(0, 0.8, 0.6).normalize();
    camera.position.copy(dir.multiplyScalar(dist));
    camera.lookAt(0, -0.1, 0.25);
    camera.updateProjectionMatrix();
  }, [camera, size]);

  return null;
}

function Ready({ onReady }: { onReady?: () => void }) {
  const fired = useRef(false);
  useFrame(() => {
    if (fired.current) return;
    fired.current = true;
    onReady?.();
  });
  return null;
}

export default function KeyboardScene({ active, onReady, ...props }: KeyboardSceneProps) {
  const [dpr, setDpr] = useState<[number, number]>([1, 2]);
  const [fonts, setFonts] = useState<{ sans: string; mono: string } | null>(null);

  // Legends are drawn with the page fonts, so wait for them.
  useEffect(() => {
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) setFonts(resolveFonts());
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Canvas
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 12, 9], fov: 26, near: 0.1, far: 80 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
      aria-hidden="true"
    >
      <PerformanceMonitor onDecline={() => setDpr([1, 1.25])} onIncline={() => setDpr([1, 2])} />
      <Fit />
      <ambientLight intensity={0.25} />
      <directionalLight position={[-4, 9, 5]} intensity={1.4} />
      <pointLight position={[5, 2.5, 4]} intensity={14} distance={16} color="#7a5cff" />
      {fonts ? (
        <>
          <Ready onReady={onReady} />
          <Keyboard {...props} fonts={fonts} />
        </>
      ) : null}
      <Underglow />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 8, 2]} rotation-x={Math.PI / 2} scale={[16, 5, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[-8, 2, 2]} rotation-y={Math.PI / 2} scale={[4, 10, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#8f78ff" position={[8, 2, 2]} rotation-y={-Math.PI / 2} scale={[4, 10, 1]} />
        <Lightformer form="rect" intensity={0.8} position={[0, 3, 9]} scale={[14, 3, 1]} />
      </Environment>
    </Canvas>
  );
}

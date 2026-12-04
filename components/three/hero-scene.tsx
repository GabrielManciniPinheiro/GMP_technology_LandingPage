"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor, useCursor } from "@react-three/drei";
import { createStrokeGeometry, MARK_SIZE } from "@/components/three/mark-geometry";
import { onIntroDone } from "@/components/site/document-flags";

export type HeroSceneLabels = {
  front: { label: string; detail: string };
  back: { label: string; detail: string };
};


type HeroSceneProps = {
  active: boolean;
  reducedMotion: boolean;
  split: boolean;
  onToggleSplit: () => void;
  /** DOM labels that follow each piece (rendered outside the canvas). */
  frontLabelRef: RefObject<HTMLElement | null>;
  backLabelRef: RefObject<HTMLElement | null>;
  onReady?: () => void;
};

const damp = THREE.MathUtils.damp;
const TAU = Math.PI * 2;

/** Shared, mutable interaction state (kept outside React to avoid re-renders). */
type Interaction = {
  pointer: THREE.Vector2;
  dragging: boolean;
  spin: number;
  spinVelocity: number;
};

// Where each label is pinned, in the local space of its piece.
// Both sit just above their piece so they never cover the name below.
const FRONT_ANCHOR = new THREE.Vector3(2.45, 2.75, 0.3);
const BACK_ANCHOR = new THREE.Vector3(-2.2, 2.6, -0.3);

function Mark({
  reducedMotion,
  interactionRef,
  split,
  onToggle,
  frontLabelRef,
  backLabelRef,
}: {
  reducedMotion: boolean;
  interactionRef: RefObject<Interaction>;
  split: boolean;
  onToggle: () => void;
  frontLabelRef: RefObject<HTMLElement | null>;
  backLabelRef: RefObject<HTMLElement | null>;
}) {
  const geometry = useMemo(() => createStrokeGeometry(), []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  const root = useRef<THREE.Group>(null!);
  const violet = useRef<THREE.Group>(null!);
  const graphite = useRef<THREE.Group>(null!);
  const [hovered, setHovered] = useState(false);
  const started = useRef(reducedMotion);
  const startTime = useRef<number | null>(null);
  const scratch = useRef(new THREE.Vector3());
  const viewport = useThree((state) => state.viewport);

  useCursor(hovered, "pointer");

  useEffect(() => {
    if (reducedMotion) return;
    return onIntroDone(() => {
      started.current = true;
    });
  }, [reducedMotion]);

  // Fit the mark to the canvas.
  const fit = Math.min(viewport.height * 0.62, viewport.width * 0.7) / MARK_SIZE;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const it = interactionRef.current;
    const t = state.clock.elapsedTime;

    // Intro: the two strokes fly in from opposite corners once the preloader is gone.
    if (started.current && startTime.current === null) startTime.current = reducedMotion ? t - 10 : t;
    const introT = startTime.current === null ? 0 : Math.min(1, (t - startTime.current) / 1.7);
    const assemble = 1 - Math.pow(1 - introT, 4);

    // Drag inertia, then settle back to the nearest full turn.
    if (!it.dragging) {
      it.spin += it.spinVelocity * dt;
      it.spinVelocity = damp(it.spinVelocity, 0, 3.2, dt);
      if (Math.abs(it.spinVelocity) < 0.35) it.spin = damp(it.spin, Math.round(it.spin / TAU) * TAU, 2.2, dt);
    }

    // Scroll: drift up and turn away as the hero leaves the viewport.
    const scroll = THREE.MathUtils.clamp(window.scrollY / Math.max(1, window.innerHeight), 0, 1.2);

    const idle = reducedMotion ? 0 : Math.sin(t * 0.45) * 0.14;
    const g = root.current;
    g.rotation.y = damp(g.rotation.y, it.spin + idle + it.pointer.x * 0.4 + (1 - assemble) * -1.4, 5, dt);
    g.rotation.x = damp(g.rotation.x, -it.pointer.y * 0.22 + scroll * 0.6, 5, dt);
    g.position.y = damp(g.position.y, scroll * viewport.height * 0.2 + (reducedMotion ? 0 : Math.sin(t * 0.8) * 0.05), 6, dt);
    const scale = fit * (0.8 + 0.2 * assemble) * (1 - scroll * 0.12);
    g.scale.setScalar(damp(g.scale.x, scale, 6, dt));

    // Assembly + exploded view.
    const s = split ? 1 : 0;
    const away = 1 - assemble;
    const v = violet.current;
    const k = graphite.current;
    v.position.x = damp(v.position.x, s * 0.95 + away * 3.6, 4.5, dt);
    v.position.y = damp(v.position.y, s * 0.3 - away * 2.8, 4.5, dt);
    v.position.z = damp(v.position.z, s * 0.9 + away * 1.5, 4.5, dt);
    v.rotation.y = damp(v.rotation.y, s * -0.5 + away * 1.6, 4.5, dt);
    k.position.x = damp(k.position.x, -s * 0.95 - away * 3.6, 4.5, dt);
    k.position.y = damp(k.position.y, -s * 0.3 + away * 2.8, 4.5, dt);
    k.position.z = damp(k.position.z, -s * 0.9 - away * 1.5, 4.5, dt);
    k.rotation.y = damp(k.rotation.y, s * 0.5 - away * 1.6, 4.5, dt);

    // Pin the DOM labels to the pieces.
    const pin = (el: HTMLElement | null, piece: THREE.Group, anchor: THREE.Vector3) => {
      if (!el) return;
      const p = scratch.current.copy(anchor);
      piece.localToWorld(p);
      p.project(state.camera);
      const x = ((p.x + 1) / 2) * state.size.width;
      const y = ((1 - p.y) / 2) * state.size.height;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };
    pin(frontLabelRef.current, v, FRONT_ANCHOR);
    pin(backLabelRef.current, k, BACK_ANCHOR);
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta > 6) return; // it was a drag
    onToggle();
  };
  const pointer = {
    onClick: handleClick,
    onPointerOver: () => setHovered(true),
    onPointerOut: () => setHovered(false),
  };

  return (
    <group ref={root} scale={0.001}>
      <group ref={violet}>
        <mesh geometry={geometry} rotation-z={Math.PI} {...pointer}>
          <meshPhysicalMaterial
            color="#5a3bff"
            metalness={0.25}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.08}
            emissive="#2a12c4"
            emissiveIntensity={0.28}
            envMapIntensity={1.15}
          />
        </mesh>
      </group>
      <group ref={graphite}>
        <mesh geometry={geometry} {...pointer}>
          <meshPhysicalMaterial
            color="#b4b4c0"
            metalness={0.92}
            roughness={0.3}
            clearcoat={0.6}
            clearcoatRoughness={0.2}
            envMapIntensity={1.1}
          />
        </mesh>
      </group>
    </group>
  );
}

/** Slow-drifting specks that give the void some depth. */
function Dust({ reducedMotion }: { reducedMotion: boolean }) {
  const points = useRef<THREE.Points>(null!);
  const geometry = useMemo(() => {
    const count = 260;
    const positions = new Float32Array(count * 3);
    // Deterministic pseudo-random so every visit looks the same.
    let seed = 7;
    const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < count; i++) {
      const r = 3 + random() * 6;
      const theta = random() * TAU;
      const phi = Math.acos(2 * random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = r * Math.cos(phi) - 3;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (!reducedMotion) points.current.rotation.y += delta * 0.015;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial size={0.022} color="#b9b0ff" transparent opacity={0.45} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/** Drag-to-spin on the whole canvas, plus pointer tracking across the window. */
function Controls({ interactionRef }: { interactionRef: RefObject<Interaction> }) {
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    const el = gl.domElement;
    const it = interactionRef.current;
    let lastX = 0;
    let lastTime = 0;

    const onMove = (event: PointerEvent) => {
      it.pointer.set((event.clientX / window.innerWidth) * 2 - 1, -(event.clientY / window.innerHeight) * 2 + 1);
      if (!it.dragging) return;
      const now = performance.now();
      const dx = event.clientX - lastX;
      const dt = Math.max(1, now - lastTime) / 1000;
      const turn = (dx / el.clientWidth) * Math.PI * 1.6;
      it.spin += turn;
      it.spinVelocity = THREE.MathUtils.lerp(it.spinVelocity, turn / dt, 0.5);
      lastX = event.clientX;
      lastTime = now;
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") return; // touch scrolls the page; taps still split
      it.dragging = true;
      it.spinVelocity = 0;
      lastX = event.clientX;
      lastTime = performance.now();
      el.style.cursor = "grabbing";
    };
    const onUp = () => {
      if (!it.dragging) return;
      it.dragging = false;
      el.style.cursor = "";
    };

    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [gl, interactionRef]);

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

export default function HeroScene({
  active,
  reducedMotion,
  split,
  onToggleSplit,
  frontLabelRef,
  backLabelRef,
  onReady,
}: HeroSceneProps) {
  const [dpr, setDpr] = useState<[number, number]>([1, 2]);
  const interactionRef = useRef<Interaction>({
    pointer: new THREE.Vector2(),
    dragging: false,
    spin: 0,
    spinVelocity: 0,
  });

  const toggle = () => {
    // A little kick so the change reads as physical.
    interactionRef.current.spinVelocity += split ? -2.2 : 2.2;
    onToggleSplit();
  };

  return (
    <Canvas
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 10], fov: 30, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onPointerMissed={() => split && toggle()}
      style={{ touchAction: "pan-y" }}
      aria-hidden="true"
    >
      <PerformanceMonitor onDecline={() => setDpr([1, 1.25])} onIncline={() => setDpr([1, 2])} />
      <Ready onReady={onReady} />
      <Controls interactionRef={interactionRef} />

      <ambientLight intensity={0.15} />
      <directionalLight position={[4, 6, 6]} intensity={1.6} />
      <pointLight position={[-4, -2, 3]} intensity={18} color="#6b4dff" distance={14} />

      <Mark
        reducedMotion={reducedMotion}
        interactionRef={interactionRef}
        split={split}
        onToggle={toggle}
        frontLabelRef={frontLabelRef}
        backLabelRef={backLabelRef}
      />
      <Dust reducedMotion={reducedMotion} />

      {/* Studio lighting baked once into an environment map — no HDR download. */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={4} position={[0, 6, 3]} rotation-x={Math.PI / 2} scale={[12, 4, 1]} />
        <Lightformer form="rect" intensity={2.2} position={[-6, 1, 1]} rotation-y={Math.PI / 2} scale={[3, 12, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#8f78ff" position={[6, -1, 1]} rotation-y={-Math.PI / 2} scale={[3, 10, 1]} />
        <Lightformer form="ring" intensity={2.5} color="#5432ff" position={[0, 0, -8]} scale={8} />
        <Lightformer form="rect" intensity={0.8} position={[0, -6, 2]} rotation-x={-Math.PI / 2} scale={[12, 3, 1]} />
      </Environment>
    </Canvas>
  );
}

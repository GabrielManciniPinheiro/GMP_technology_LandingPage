"use client";

import { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";
import { SAO_PAULO } from "@/lib/site";
import { cn } from "@/lib/utils";

// cobe's convention for turning a location into globe angles.
const toPhi = (longitude: number) => Math.PI - ((longitude * Math.PI) / 180 - Math.PI / 2);
const HOME_PHI = toPhi(SAO_PAULO[1]);
const HOME_THETA = 0.18;

/**
 * Dotted globe (cobe) slowly turning, with São Paulo marked. Drag to spin;
 * it eases back home. Rendering pauses while offscreen.
 */
export function Globe({ label, marker, className }: { label: string; marker: string; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let size = el.offsetWidth;

    let phi = HOME_PHI - 0.9;
    let drift = 0;
    let dragX: number | null = null;
    let dragOffset = 0;
    let velocity = 0;
    let frame = 0;
    let running = false;

    const globe = createGlobe(el, {
      devicePixelRatio: dpr,
      width: size * dpr,
      height: size * dpr,
      phi,
      theta: HOME_THETA,
      dark: 1,
      diffuse: 1.15,
      mapSamples: 18000,
      mapBrightness: 5.5,
      mapBaseBrightness: 0.02,
      baseColor: [0.17, 0.17, 0.21],
      markerColor: [0.47, 0.36, 1],
      glowColor: [0.2, 0.15, 0.45],
      markers: [{ location: SAO_PAULO, size: 0.075, id: "sp" }],
      markerElevation: 0.01,
      opacity: 0.92,
      scale: 1,
    });

    const render = () => {
      // Drift slowly around the globe and back, so São Paulo keeps coming home.
      if (!reduced && dragX === null) drift += 0.004;
      if (dragX === null) {
        dragOffset += velocity;
        velocity *= 0.92;
        dragOffset *= 0.985;
      }
      const target = HOME_PHI + Math.sin(drift) * 0.55 + dragOffset;
      phi += (target - phi) * 0.08;
      globe.update({ phi });
      frame = requestAnimationFrame(render);
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(render);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), { rootMargin: "100px" });
    io.observe(el);

    const ro = new ResizeObserver(() => {
      size = el.offsetWidth;
      globe.update({ width: size * dpr, height: size * dpr });
    });
    ro.observe(el);

    const onDown = (event: PointerEvent) => {
      dragX = event.clientX;
      el.setPointerCapture(event.pointerId);
      el.style.cursor = "grabbing";
    };
    const onMove = (event: PointerEvent) => {
      if (dragX === null) return;
      const delta = (event.clientX - dragX) / size;
      dragX = event.clientX;
      dragOffset += delta * 3;
      velocity = delta * 3;
    };
    const onUp = () => {
      dragX = null;
      el.style.cursor = "";
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);

    const fadeIn = window.setTimeout(() => setVisible(true), 120);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.clearTimeout(fadeIn);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      globe.destroy();
    };
  }, []);

  return (
    <div className={cn("relative aspect-square w-full", className)}>
      <canvas
        ref={canvas}
        role="img"
        aria-label={label}
        className={cn(
          "h-full w-full cursor-grab touch-pan-y transition-opacity duration-1000 [contain:layout_paint_size]",
          visible ? "opacity-100" : "opacity-0",
        )}
      />
      <span className="globe-label pointer-events-none rounded-full border border-white/10 bg-ink-900/80 px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.14em] whitespace-nowrap text-fg uppercase backdrop-blur">
        {marker}
      </span>
    </div>
  );
}

"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import { GmpMark } from "@/components/ui/gmp-mark";
import { cn } from "@/lib/utils";
import { useInView, useReducedMotion, useWebGL } from "@/components/three/use-browser";
import type { HeroSceneLabels } from "@/components/three/hero-scene";

// three.js stays out of the server bundle and loads after the page is interactive.
const HeroScene = dynamic(() => import("@/components/three/hero-scene"), { ssr: false });

export function HeroCanvas({
  labels,
  hint,
  className,
}: {
  labels: HeroSceneLabels;
  hint: { pointer: string; touch: string };
  className?: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  const inView = useInView(container, "0px");
  const webgl = useWebGL();
  const reducedMotion = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [split, setSplit] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const toggle = useCallback(() => setSplit((value) => !value), []);

  const labelClass =
    "pointer-events-none absolute top-0 left-0 z-10 w-max transition-[opacity,filter] duration-700 ease-out-expo will-change-transform";

  return (
    <div ref={container} className={cn("relative", className)}>
      {/* Static mark: shown until the 3D scene renders, and as the no-WebGL fallback. */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 grid place-items-center transition-opacity duration-1000",
          ready ? "opacity-0" : webgl === false ? "opacity-100" : "opacity-15",
        )}
      >
        <GmpMark className="w-[40%] max-w-[260px]" />
      </div>

      {webgl ? (
        <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
          <HeroScene
            active={inView}
            reducedMotion={reducedMotion}
            split={split}
            onToggleSplit={toggle}
            frontLabelRef={front}
            backLabelRef={back}
            onReady={onReady}
          />
        </div>
      ) : null}

      {/* How to interact; fades out once the mark has been taken apart. */}
      <p
        className={cn(
          "eyebrow pointer-events-none absolute right-0 bottom-1 flex items-center gap-2 whitespace-nowrap transition-opacity duration-500 md:top-3 md:bottom-auto lg:right-[clamp(1.25rem,4vw,3.5rem)]",
          split || webgl === false ? "opacity-0" : "opacity-100",
        )}
      >
        <span className="inline-block h-px w-6 bg-fg-faint" aria-hidden="true" />
        <span className="[@media(hover:none)]:hidden">{hint.pointer}</span>
        <span className="hidden [@media(hover:none)]:inline">{hint.touch}</span>
      </p>

      {/* Labels for the exploded view, pinned to each stroke by the scene. */}
      <div aria-hidden={!split} className="pointer-events-none absolute inset-0">
        <div ref={front} className={labelClass} style={{ opacity: split ? 1 : 0, filter: `blur(${split ? 0 : 8}px)` }}>
          <div className="-translate-x-full -translate-y-full border-r border-violet-bright/60 pr-3 text-right">
            <p className="font-mono text-[0.625rem] tracking-[0.16em] text-violet-soft uppercase">01 — {labels.front.label}</p>
            <p className="mt-1 text-sm text-fg">{labels.front.detail}</p>
          </div>
        </div>
        <div ref={back} className={labelClass} style={{ opacity: split ? 1 : 0, filter: `blur(${split ? 0 : 8}px)` }}>
          <div className="-translate-x-full -translate-y-full border-r border-white/30 pr-3 text-right">
            <p className="font-mono text-[0.625rem] tracking-[0.16em] text-fg-subtle uppercase">02 — {labels.back.label}</p>
            <p className="mt-1 text-sm text-fg">{labels.back.detail}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

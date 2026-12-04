"use client";

import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Perspective tilt that follows the pointer, with a moving specular glare and
 * an optional label that trails the cursor. Mouse/pen only; touch is left alone.
 */
export function TiltCard({
  children,
  className,
  max = 7,
  cursorLabel,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  cursorLabel?: ReactNode;
}) {
  const card = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const update = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const el = card.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * max * 1.3}deg`);
      el.style.setProperty("--gx", `${x * 100}%`);
      el.style.setProperty("--gy", `${y * 100}%`);
      el.dataset.active = "";
      if (label.current) {
        label.current.style.translate = `${event.clientX - rect.left}px ${event.clientY - rect.top}px`;
      }
    });
  };

  const reset = () => {
    const el = card.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    delete el.dataset.active;
  };

  return (
    <div className={cn("tilt-scene", className)}>
      <div ref={card} className="tilt-card group/tilt relative h-full w-full" onPointerMove={update} onPointerLeave={reset}>
        {children}
        <div aria-hidden="true" className="tilt-glare pointer-events-none absolute inset-0 rounded-[inherit]" />
        {cursorLabel ? (
          <div ref={label} aria-hidden="true" className="tilt-label pointer-events-none absolute top-0 left-0 z-10">
            {cursorLabel}
          </div>
        ) : null}
      </div>
    </div>
  );
}

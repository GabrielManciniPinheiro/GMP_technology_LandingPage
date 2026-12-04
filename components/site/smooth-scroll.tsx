"use client";

import { ReactLenis } from "lenis/react";

/** Inertial scrolling for wheel input. Lenis disables itself for reduced motion. */
export function SmoothScroll() {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.11,
        wheelMultiplier: 1,
        anchors: { offset: -16 },
        autoRaf: true,
        respectReducedMotion: true,
      }}
    />
  );
}

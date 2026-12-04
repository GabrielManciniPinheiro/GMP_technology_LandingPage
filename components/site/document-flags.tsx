"use client";

import { useLayoutEffect } from "react";
import { InlineScript } from "@/components/ui/inline-script";

/**
 * Flags set on <html> before first paint:
 * - data-js: scroll-reveal animations may hide content until it enters the viewport.
 * - data-intro="skip": no preloader (already seen this session, or reduced motion).
 */
const FLAGS_SCRIPT = `(function(){var d=document.documentElement;d.setAttribute("data-js","");try{var r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(r||sessionStorage.getItem("gmp-intro")){d.setAttribute("data-intro","skip")}else{sessionStorage.setItem("gmp-intro","1")}}catch(e){}window.__gmpIntro=d.getAttribute("data-intro")||"play"})()`;

declare global {
  interface Window {
    __gmpIntro?: "play" | "skip";
  }
}

export function DocumentFlags() {
  // React's dev-only Strict Mode remount resets <html> attributes to the JSX
  // ones; re-apply what the inline script decided. No-op in production.
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-js", "");
    if (window.__gmpIntro === "skip") root.setAttribute("data-intro", "skip");
  }, []);

  return <InlineScript html={FLAGS_SCRIPT} />;
}

/**
 * Calls `callback` once the preloader has finished wiping away (immediately when
 * it was skipped). The preloader is pure CSS, so we wait on its exit animation.
 */
export function onIntroDone(callback: () => void) {
  let cancelled = false;
  const run = () => {
    if (!cancelled) callback();
  };

  const preloader = document.querySelector<HTMLElement>("[data-preloader]");
  const exit = preloader
    ?.getAnimations()
    .find((animation) => (animation as CSSAnimation).animationName === "preloader-exit");

  if (window.__gmpIntro !== "play" || !exit || exit.playState === "finished") {
    queueMicrotask(run);
  } else {
    // Start slightly before the wipe ends so the 3D assembly overlaps it.
    const remaining = Math.max(0, Number(exit.effect?.getComputedTiming().endTime ?? 0) - Number(exit.currentTime ?? 0));
    const timer = window.setTimeout(run, Math.max(0, remaining - 450));
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }
  return () => {
    cancelled = true;
  };
}

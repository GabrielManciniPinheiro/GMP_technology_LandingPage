"use client";

import dynamic from "next/dynamic";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import type { Dictionary } from "@/lib/dictionaries/pt";
import type { Locale } from "@/lib/i18n";
import { ALL_KEYS, SELECTABLE_KEYS, STACK_GROUPS, type KeyDef } from "@/lib/content/stack";
import { TECH_ICONS } from "@/lib/tech-icons";
import { cn } from "@/lib/utils";
import { GmpMark } from "@/components/ui/gmp-mark";
import { TechIcon } from "@/components/ui/icons";
import { useInView, useReducedMotion, useWebGL } from "@/components/three/use-browser";
import type { KeyboardController } from "@/components/three/keyboard-scene";

const KeyboardScene = memo(dynamic(() => import("@/components/three/keyboard-scene"), { ssr: false }));

const KEY_BY_CODE = new Map(ALL_KEYS.filter((k) => k.code).map((k) => [k.code!, k]));
const KEY_BY_NAME = new Map(SELECTABLE_KEYS.map((k) => [k.info!.name, k]));

type Labels = Dictionary["stack"];

function KeyVisual({ item }: { item: KeyDef }) {
  if (item.icon === "gmp") return <GmpMark className="h-8 w-8" />;
  if (item.icon) {
    const hex = TECH_ICONS[item.icon].hex;
    return <TechIcon slug={item.icon} className="h-8 w-8" style={{ color: hex === "#000000" ? "#fff" : hex }} />;
  }
  return (
    <span className="font-mono text-xl font-medium text-violet-soft">
      {item.text ?? (item.glyph === "braces" ? "{ }" : item.glyph === "sparkle" ? "✦" : item.glyph === "webhooks" ? "↩" : "◇")}
    </span>
  );
}

function legendFor(item: KeyDef) {
  if (item.code === "Space") return "Space";
  if (item.code === "Escape") return "Esc";
  if (item.code === "Enter") return "Enter";
  return item.legend ?? "—";
}

export function StackExplorer({ labels, locale }: { labels: Labels; locale: Locale }) {
  const section = useRef<HTMLDivElement>(null);
  const canvasBox = useRef<HTMLDivElement>(null);
  const controller = useRef<KeyboardController | null>(null);
  const [selected, setSelected] = useState<KeyDef | null>(null);
  const [hovered, setHovered] = useState<KeyDef | null>(null);
  const [ready, setReady] = useState(false);
  const webgl = useWebGL();
  const reducedMotion = useReducedMotion();
  const inView = useInView(canvasBox, "100px");
  const focused = useInView(section, "-35% 0px -35% 0px");
  const lenis = useLenis();

  const activate = useCallback(
    (item: KeyDef) => {
      if (item.action === "contact") {
        if (lenis) lenis.scrollTo("#contact", { offset: -16 });
        else document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (item.info) setSelected(item);
    },
    [lenis],
  );
  const hover = useCallback((item: KeyDef | null) => setHovered(item), []);
  const onReady = useCallback(() => setReady(true), []);

  // Type on the real keyboard while the section is centred on screen.
  useEffect(() => {
    if (!focused) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      const item = KEY_BY_CODE.get(event.code);
      if (!item) return;
      // Enter/Space on a focused control keep their native behaviour.
      if ((event.code === "Enter" || event.code === "Space") && target && target !== document.body) return;
      if (event.code === "Space") event.preventDefault();
      controller.current?.press(item.id);
      if (item.info && item.action !== "contact") setSelected(item);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [focused]);

  const shown = hovered ?? selected;
  const info = shown?.info;

  return (
    <div ref={section} className="mt-16 md:mt-20">
      <div className="grid grid-cols-12 gap-x-6 gap-y-8">
        {/* 3D keyboard */}
        <div
          ref={canvasBox}
          className="relative col-span-12 aspect-[16/10] overflow-hidden rounded-[1.25rem] border border-white/[0.06] bg-[radial-gradient(120%_90%_at_50%_100%,rgb(84_50_255/0.10),transparent_60%)] sm:aspect-[16/9] lg:col-span-8 lg:aspect-auto lg:min-h-[480px]"
        >
          {webgl ? (
            <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
              <KeyboardScene
                active={inView}
                selectedId={selected?.id ?? null}
                reducedMotion={reducedMotion}
                controllerRef={controller}
                onHover={hover}
                onActivate={activate}
                onReady={onReady}
              />
            </div>
          ) : null}
          {!ready ? (
            <p className="eyebrow absolute inset-0 grid place-items-center px-6 text-center">
              {webgl === false ? labels.noWebgl : labels.loading}
            </p>
          ) : null}
          <p className="eyebrow pointer-events-none absolute bottom-4 left-5 hidden md:block">{labels.hintKeys}</p>
        </div>

        {/* Details panel */}
        <div className="col-span-12 lg:col-span-4" aria-live="polite">
          <div className="flex h-full min-h-[300px] flex-col rounded-[1.25rem] border border-white/[0.07] bg-white/[0.02] p-6 md:p-8">
            {shown && info ? (
              <div key={shown.id} className="panel-in flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div className="grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-ink-850 shadow-[inset_0_-3px_0_rgb(255_255_255/0.04)]">
                    <KeyVisual item={shown} />
                  </div>
                  <p className="flex items-center gap-2">
                    <span className="eyebrow">{labels.keyLabel}</span>
                    <kbd className="rounded-md border border-white/12 bg-ink-850 px-2 py-1 font-mono text-[0.6875rem] text-fg-muted shadow-[0_2px_0_rgb(255_255_255/0.06)]">
                      {legendFor(shown)}
                    </kbd>
                  </p>
                </div>
                <p className="eyebrow mt-8 text-violet-soft">{labels.categories[info.category]}</p>
                <h3 className="mt-2 text-[clamp(1.9rem,2.6vw,2.4rem)] leading-[1.05] font-medium tracking-[-0.04em]">{info.name}</h3>
                <p className="mt-4 leading-relaxed text-fg-muted">{info.note[locale]}</p>
                {info.usedAt ? (
                  <div className="mt-auto border-t hairline pt-5">
                    <p className="eyebrow">{labels.usedAt}</p>
                    <p className="mt-2 text-sm leading-relaxed text-fg">{info.usedAt[locale]}</p>
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="flex h-full flex-col">
                <div className="grid h-16 w-16 place-items-center rounded-2xl border border-dashed border-white/15">
                  <span className="font-mono text-xs text-fg-subtle">⌘</span>
                </div>
                <h3 className="mt-8 text-2xl font-medium tracking-[-0.03em]">{labels.promptTitle}</h3>
                <p className="mt-3 leading-relaxed text-fg-muted">{labels.promptText}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full list: accessible, indexable, and doubles as a remote for the keyboard. */}
      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-8 md:mt-20">
        <h3 className="eyebrow col-span-12 lg:col-span-3">{labels.listTitle}</h3>
        <dl className="col-span-12 grid gap-x-6 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
          {STACK_GROUPS.map((group) => (
            <div key={group.category} className="border-t hairline py-4">
              <dt className="eyebrow mb-3">{labels.categories[group.category]}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {group.items.map((name) => {
                  const item = KEY_BY_NAME.get(name)!;
                  const isActive = selected?.id === item.id;
                  return (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setSelected(item);
                        controller.current?.press(item.id);
                      }}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-sm transition-colors duration-200",
                        isActive
                          ? "border-violet-bright bg-violet text-white"
                          : "border-white/10 text-fg-muted hover:border-white/25 hover:text-fg",
                      )}
                    >
                      {name}
                    </button>
                  );
                })}
              </dd>
            </div>
          ))}
          <div className="border-t hairline py-4 sm:col-span-2 xl:col-span-3">
            <p className="text-sm text-fg-muted">
              <span className="eyebrow mr-3">{labels.alsoLabel}</span>
              {labels.also}
            </p>
          </div>
        </dl>
      </div>
    </div>
  );
}

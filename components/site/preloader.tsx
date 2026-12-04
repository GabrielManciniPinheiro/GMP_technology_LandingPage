import { MARK_CENTER, MARK_PATH, MARK_VIEWBOX } from "@/lib/gmp-mark";

/**
 * Intro overlay, driven entirely by CSS (globals.css → "Preloader") so it never
 * waits on JavaScript: the two strokes of the mark draw themselves, fill in, and
 * the overlay wipes upwards. Hidden before first paint for returning visitors.
 */
export function Preloader({ caption, name }: { caption: string; name: string }) {
  return (
    <div data-preloader="" aria-hidden="true" className="preloader fixed inset-0 z-[100] bg-ink-950">
      <div className="absolute inset-0 grid place-items-center">
        <svg viewBox={MARK_VIEWBOX} className="h-16 w-16 overflow-visible md:h-20 md:w-20">
          <path d={MARK_PATH} pathLength={1} className="pl-stroke pl-light" />
          <path
            d={MARK_PATH}
            pathLength={1}
            transform={`rotate(180 ${MARK_CENTER.x} ${MARK_CENTER.y})`}
            className="pl-stroke pl-violet"
          />
        </svg>
      </div>
      <div className="shell absolute inset-x-0 bottom-0 flex items-end justify-between pb-8 md:pb-10">
        <p className="eyebrow">
          {name} <span className="text-fg-faint">— {caption}</span>
        </p>
        <p className="pl-count font-mono text-[clamp(2.5rem,6vw,5rem)] leading-none font-light tracking-tight text-fg tabular-nums" />
      </div>
      <div className="pl-bar absolute inset-x-0 bottom-0 h-px origin-left bg-violet" />
    </div>
  );
}

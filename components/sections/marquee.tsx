import type { Dictionary } from "@/lib/dictionaries/pt";
import { GmpMark } from "@/components/ui/gmp-mark";

/** Endless band with the companies and schools on the CV. */
export function Marquee({ dict }: { dict: Dictionary }) {
  const items = dict.marquee.items;
  // Each half holds the list twice so it always spans ultra-wide screens.
  const half = (
    <ul className="flex shrink-0 items-center">
      {[...items, ...items].map((item, i) => (
        <li key={i} className="flex items-center">
          <span className="px-8 text-[clamp(1.5rem,3vw,2.5rem)] font-medium tracking-[-0.03em] whitespace-nowrap text-fg-subtle md:px-12">
            {item}
          </span>
          <GmpMark tone="mono" className="h-4 w-4 text-fg-faint" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label={dict.marquee.label} className="relative border-y hairline py-8 md:py-10">
      <p className="sr-only">{items.join(", ")}</p>
      <div className="marquee-mask flex overflow-hidden" aria-hidden="true">
        <div className="flex animate-marquee motion-reduce:animate-none">
          {half}
          {half}
        </div>
      </div>
    </section>
  );
}

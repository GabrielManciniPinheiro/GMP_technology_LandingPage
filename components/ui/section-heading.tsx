import type { ReactNode } from "react";
import { Reveal, RevealWords } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/**
 * Section opener used across the page: index + label on a hairline, a large
 * title, and an optional intro paragraph aligned to the right columns.
 */
export function SectionHeading({
  index,
  label,
  title,
  intro,
  id,
  aside,
  className,
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
  id: string;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("grid grid-cols-12 gap-x-6 gap-y-8", className)}>
      <Reveal className="col-span-12 flex items-center gap-4 border-t hairline pt-5">
        <span className="eyebrow text-violet-soft">{index}</span>
        <span className="eyebrow">{label}</span>
        {aside ? <span className="eyebrow ml-auto">{aside}</span> : null}
      </Reveal>
      <RevealWords
        id={id}
        text={title}
        className="col-span-12 text-[clamp(2.6rem,6.4vw,6.5rem)] leading-[0.95] font-medium tracking-[-0.045em] text-balance lg:col-span-8"
      />
      {intro ? (
        <Reveal
          as="p"
          delay={120}
          className="col-span-12 max-w-md self-end text-base leading-relaxed text-fg-muted md:col-span-6 lg:col-span-4 lg:justify-self-end lg:pb-2"
        >
          {intro}
        </Reveal>
      ) : null}
    </header>
  );
}

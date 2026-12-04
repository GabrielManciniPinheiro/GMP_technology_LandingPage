import type { Dictionary } from "@/lib/dictionaries/pt";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Approach({ dict }: { dict: Dictionary }) {
  const t = dict.approach;

  return (
    <section id="approach" aria-labelledby="approach-title" className="shell scroll-mt-20 py-24 md:py-32">
      <SectionHeading id="approach-title" index="04" label={t.label} title={t.title} intro={t.intro} />

      <ol className="mt-16 grid gap-px overflow-hidden rounded-[1.25rem] border border-white/[0.07] bg-white/[0.07] md:mt-24 md:grid-cols-2">
        {t.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={(i % 2) * 90}
            className="group relative flex flex-col bg-ink-950 p-7 transition-colors duration-500 hover:bg-ink-900 md:p-10 lg:p-12"
          >
            <div className="flex items-start justify-between gap-6">
              <span className="font-mono text-xs tracking-wider text-violet-soft">0{i + 1}</span>
              <span
                aria-hidden="true"
                className="text-[clamp(4rem,7vw,6.5rem)] leading-[0.75] font-medium tracking-[-0.06em] text-white/[0.04] transition-colors duration-500 group-hover:text-violet/25"
              >
                0{i + 1}
              </span>
            </div>
            <h3 className="mt-6 max-w-[18ch] text-[clamp(1.6rem,2.4vw,2.15rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance">
              {item.title}
            </h3>
            <p className="mt-5 max-w-[48ch] leading-relaxed text-fg-muted text-pretty">{item.text}</p>
            <div className="mt-auto pt-10">
              <p className="border-t hairline pt-5 text-sm leading-relaxed text-fg">
                <span className="eyebrow mb-2 block text-fg-subtle">{t.inPractice}</span>
                {item.practice}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

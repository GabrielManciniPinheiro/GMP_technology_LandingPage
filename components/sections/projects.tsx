import Image from "next/image";
import type { Dictionary } from "@/lib/dictionaries/pt";
import { projects } from "@/lib/content/projects";
import { images } from "@/lib/generated/images";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { CountUp } from "@/components/ui/count-up";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function Projects({ dict }: { dict: Dictionary }) {
  const t = dict.work;
  const total = String(projects.length).padStart(2, "0");

  return (
    <section id="work" aria-labelledby="work-title" className="shell scroll-mt-20 py-24 md:py-32">
      <SectionHeading
        id="work-title"
        index="03"
        label={t.label}
        title={t.title}
        intro={t.intro}
        aside={`${total} ${t.count}`}
      />

      <div className="mt-16 md:mt-24">
        {projects.map((project, index) => {
          const copy = t.projects[project.id];
          const flip = index % 2 === 1;

          return (
            <article
              key={project.id}
              aria-labelledby={`project-${project.id}`}
              className="grid grid-cols-12 items-center gap-x-6 gap-y-10 border-t hairline py-14 md:py-20"
            >
              {/* Screenshot in a browser frame */}
              <Reveal className={cn("col-span-12 lg:col-span-7", flip && "lg:order-2 lg:col-start-6")}>
                <a href={project.url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="block">
                  <TiltCard
                    className="rounded-2xl"
                    cursorLabel={
                      <span className="flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-medium whitespace-nowrap text-ink-950 shadow-2xl">
                        {t.cursor}
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    }
                  >
                    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-850 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]">
                      <div className="flex h-9 items-center gap-3 border-b border-white/[0.06] px-4">
                        <span className="flex gap-1.5" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
                        </span>
                        <span className="mx-auto max-w-[70%] truncate rounded-md bg-white/[0.05] px-3 py-1 font-mono text-[0.625rem] tracking-wide text-fg-subtle">
                          {project.domain}
                        </span>
                        <span className="w-[42px]" aria-hidden="true" />
                      </div>
                      <div className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: project.surface }}>
                        <Image
                          src={images[project.image].src}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 56vw, 94vw"
                          placeholder="blur"
                          blurDataURL={images[project.image].blurDataURL}
                          className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover/tilt:scale-[1.03]"
                          style={{ objectPosition: project.focus ?? "50% 50%" }}
                        />
                      </div>
                    </div>
                  </TiltCard>
                </a>
              </Reveal>

              {/* Copy */}
              <div className={cn("col-span-12 lg:col-span-4", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-9")}>
                <Reveal as="p" className="flex items-center gap-3 font-mono text-xs tracking-wider text-fg-subtle">
                  <span className="text-violet-soft">{String(index + 1).padStart(2, "0")}</span>
                  <span className="h-px w-6 bg-white/15" aria-hidden="true" />
                  <span className="uppercase">{copy.category}</span>
                </Reveal>
                <Reveal
                  as="h3"
                  id={`project-${project.id}`}
                  delay={60}
                  className="mt-5 text-[clamp(2rem,3.4vw,3rem)] leading-[1] font-medium tracking-[-0.045em]"
                >
                  {copy.name}
                </Reveal>
                <Reveal as="p" delay={120} className="mt-5 leading-relaxed text-fg-muted text-pretty">
                  {copy.summary}
                </Reveal>

                <Reveal delay={160} className="mt-8">
                  <h4 className="sr-only">{t.highlightsLabel}</h4>
                  <ul className="space-y-2.5 border-t hairline pt-5">
                    {copy.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm leading-snug text-fg">
                        <span aria-hidden="true" className="mt-[0.45em] h-1 w-1 shrink-0 rounded-full bg-violet-bright" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={200} className="mt-7">
                  <h4 className="sr-only">{t.tagsLabel}</h4>
                  <ul className="flex flex-wrap gap-1.5">
                    {copy.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-white/[0.05] px-2.5 py-1 font-mono text-[0.625rem] tracking-wide text-fg-muted">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={240} className="mt-9">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3 text-[0.9375rem] font-medium"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-white/12 transition-colors duration-300 group-hover:border-violet-bright group-hover:bg-violet group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-px group-hover:-translate-y-px" />
                    </span>
                    <span>
                      {t.visit}
                      <span className="block font-mono text-[0.6875rem] font-normal tracking-wide text-fg-subtle">{project.domain}</span>
                    </span>
                    <span className="sr-only">({dict.a11y.newTab})</span>
                  </a>
                </Reveal>
              </div>
            </article>
          );
        })}
      </div>

      {/* The featured projects are a selection: point to the rest. */}
      <div className="grid grid-cols-12 items-end gap-x-6 gap-y-8 border-t hairline pt-14 md:pt-20">
        <Reveal as="p" className="col-span-12 text-[clamp(5rem,13vw,11rem)] leading-[0.8] font-medium tracking-[-0.06em] lg:col-span-6">
          <CountUp value={20} suffix="+" />
          <span className="sr-only"> {t.more.label}</span>
        </Reveal>
        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <Reveal as="p" aria-hidden="true" className="eyebrow">
            {t.more.label}
          </Reveal>
          <Reveal as="p" delay={80} className="mt-4 max-w-[44ch] text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-normal text-fg-muted text-pretty">
            {t.more.text}
          </Reveal>
          <Reveal delay={160} className="mt-8">
            <a
              href="#contact"
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/12 pr-5 pl-6 text-[0.9375rem] font-medium transition-colors duration-300 hover:border-violet-bright hover:bg-violet hover:text-white"
            >
              {t.more.cta}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

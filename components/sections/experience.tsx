import type { Dictionary } from "@/lib/dictionaries/pt";
import { formatDuration, formatYearMonth, hasMonth, roles } from "@/lib/content/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Experience({ dict }: { dict: Dictionary }) {
  const t = dict.experience;

  return (
    <section id="experience" aria-labelledby="experience-title" className="shell scroll-mt-20 py-24 md:py-32">
      <SectionHeading id="experience-title" index="02" label={t.label} title={t.title} intro={t.intro} />

      <ol className="mt-16 border-b hairline md:mt-24">
        {roles.map((role, index) => {
          const copy = t.roles[role.id];
          const end = role.end;
          const period = `${formatYearMonth(role.start, t.months)} — ${end ? formatYearMonth(end, t.months) : t.present}`;
          const duration = end && hasMonth(role.start) ? formatDuration(role.start, end, t.duration) : null;
          const meta = [duration, copy.kind].filter(Boolean).join(" · ");

          return (
            <li key={role.id} className="group/role grid grid-cols-12 gap-x-6 gap-y-8 border-t hairline py-12 md:py-16">
              {/* Company */}
              <Reveal className="col-span-12 lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <p className="flex items-center gap-3 font-mono text-xs tracking-wider text-fg-subtle">
                    <span className="text-violet-soft">0{index + 1}</span>
                    <span className="h-px w-6 bg-white/15" aria-hidden="true" />
                    <time>{period}</time>
                  </p>
                  <h3 className="mt-5 text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.02] font-medium tracking-[-0.04em]">
                    {role.company}
                  </h3>
                  {copy.group ? <p className="mt-2 text-sm text-fg-subtle">{copy.group}</p> : null}
                  <p className="mt-6 text-[0.9375rem] text-fg">{copy.role}</p>
                  {meta ? <p className="mt-1 font-mono text-xs tracking-wide text-fg-subtle">{meta}</p> : null}
                </div>
              </Reveal>

              {/* Work */}
              <div className="col-span-12 lg:col-span-7 lg:col-start-6">
                <Reveal as="p" className="max-w-[56ch] text-[clamp(1.125rem,1.5vw,1.3rem)] leading-[1.5] tracking-[-0.01em] text-fg text-pretty">
                  {copy.summary}
                </Reveal>

                <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
                  {copy.highlights.map((highlight, i) => (
                    <Reveal as="li" key={highlight.title} delay={i * 60} className="border-t hairline pt-4">
                      <p className="flex items-baseline gap-3">
                        <span className="font-mono text-[0.625rem] text-fg-faint">{String(i + 1).padStart(2, "0")}</span>
                        <span className="text-[0.9375rem] font-medium tracking-tight text-fg">{highlight.title}</span>
                      </p>
                      <p className="mt-2 pl-7 text-sm leading-relaxed text-fg-muted">{highlight.text}</p>
                    </Reveal>
                  ))}
                </ul>

                {role.stack.length ? (
                  <Reveal as="ul" className="mt-10 flex flex-wrap gap-2" aria-label="Stack">
                    {role.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/10 px-3 py-1 font-mono text-[0.6875rem] tracking-wide text-fg-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </Reveal>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>

      {/* Education */}
      <div className="mt-20 grid grid-cols-12 gap-x-6 gap-y-6 md:mt-28">
        <Reveal as="h3" className="eyebrow col-span-12 lg:col-span-4">
          {t.educationTitle}
        </Reveal>
        <ul className="col-span-12 grid gap-4 md:grid-cols-2 lg:col-span-8 lg:col-start-6">
          {t.education.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={i * 80}
              className="flex flex-col justify-between gap-8 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6"
            >
              <div>
                <p className="text-lg leading-snug font-medium tracking-tight text-pretty">{item.title}</p>
                {item.institution ? <p className="mt-1.5 text-sm text-fg-muted">{item.institution}</p> : null}
              </div>
              <p className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-wider text-fg-subtle uppercase">
                <span
                  aria-hidden="true"
                  className={"h-1.5 w-1.5 rounded-full " + (i === 0 ? "bg-violet-bright" : "bg-fg-subtle")}
                />
                {item.status}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

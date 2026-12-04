import type { Dictionary } from "@/lib/dictionaries/pt";
import { person } from "@/lib/site";
import { Reveal, RevealWords } from "@/components/ui/reveal";
import { ArrowUpRight, GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { LocalTime } from "@/components/site/local-time";
import { CopyEmail } from "@/components/sections/copy-email";
import { ContactForm } from "@/components/sections/contact-form";
import { Globe } from "@/components/sections/globe";

export function Contact({ dict }: { dict: Dictionary }) {
  const t = dict.contact;

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate scroll-mt-20 overflow-hidden py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[60vh] w-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(84_50_255/0.14),transparent)] blur-2xl"
      />
      <div className="shell">
        <Reveal className="flex items-center gap-4 border-t hairline pt-5">
          <span className="eyebrow text-violet-soft">06</span>
          <span className="eyebrow">{t.label}</span>
          <span className="eyebrow ml-auto flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-mint" aria-hidden="true" />
            {t.availability}
          </span>
        </Reveal>

        <RevealWords
          id="contact-title"
          text={t.title}
          className="mt-10 max-w-[14ch] text-[clamp(3rem,8.4vw,8.75rem)] leading-[0.92] font-medium tracking-[-0.055em]"
        />
        <Reveal as="p" delay={100} className="mt-8 max-w-md text-lg leading-relaxed text-fg-muted">
          {t.intro}
        </Reveal>

        <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-24">
          {/* Direct channels + globe */}
          <div className="col-span-12 lg:col-span-5">
            <Reveal>
              <p className="eyebrow">{t.emailLabel}</p>
              <a
                href={`mailto:${person.email}`}
                className="mt-3 block text-[clamp(1.4rem,2.6vw,2.1rem)] font-medium tracking-[-0.03em] break-all decoration-violet-bright decoration-2 underline-offset-[6px] hover:underline"
              >
                {person.email}
              </a>
              <div className="mt-5">
                <CopyEmail email={person.email} copyLabel={t.copy} copiedLabel={t.copied} />
              </div>
            </Reveal>

            <Reveal delay={80} className="mt-12 grid grid-cols-2 gap-6 border-t hairline pt-6">
              <div>
                <p className="eyebrow">{t.socialLabel}</p>
                <ul className="mt-3 space-y-2">
                  <li>
                    <a href={person.linkedin} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-fg transition-colors hover:text-violet-soft">
                      <LinkedInIcon className="h-4 w-4 text-fg-muted" />
                      LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                  <li>
                    <a href={person.github} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-fg transition-colors hover:text-violet-soft">
                      <GitHubIcon className="h-4 w-4 text-fg-muted" />
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="eyebrow">{t.locationLabel}</p>
                <p className="mt-3 text-fg">{t.location}</p>
                <p className="mt-1 text-sm text-fg-muted">
                  {t.timezone} · <LocalTime className="tabular-nums" />
                </p>
              </div>
            </Reveal>

            <Reveal delay={120} className="mx-auto mt-10 max-w-[420px] lg:mx-0">
              <Globe label={t.globeLabel} marker={t.globeMarker} />
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={100} className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div className="rounded-[1.5rem] border border-white/[0.08] bg-ink-900/80 p-6 shadow-[0_40px_120px_-40px_rgb(84_50_255/0.25)] md:p-10">
              <ContactForm labels={t.form} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

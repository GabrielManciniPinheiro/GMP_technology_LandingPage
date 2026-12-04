import type { CSSProperties } from "react";
import type { Dictionary } from "@/lib/dictionaries/pt";
import type { Locale } from "@/lib/i18n";
import { resumes } from "@/lib/site";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { ArrowDown, DownloadIcon } from "@/components/ui/icons";

const d = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

export function Hero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.hero;
  const resume = resumes[locale];

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-20 md:pt-24">
      {/* Soft violet bloom behind the mark. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[10%] right-[-10%] -z-10 h-[80vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgb(84_50_255/0.22),transparent)] blur-2xl"
      />

      <div className="shell relative flex flex-1 flex-col">
        {/* Meta row */}
        <div className="intro-fade flex flex-wrap items-center gap-x-6 gap-y-2 border-b hairline pb-4" style={d(0)}>
          <p className="eyebrow text-fg-muted">{t.eyebrow}</p>
          <p className="eyebrow hidden sm:block">{t.location}</p>
          <p className="eyebrow ml-auto flex items-center gap-2.5 text-fg-muted">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-mint" aria-hidden="true" />
            {t.status}
          </p>
        </div>

        {/* 3D mark */}
        <div className="relative h-[44svh] min-h-[300px] md:h-[50svh] lg:absolute lg:top-6 lg:right-0 lg:bottom-[18rem] lg:h-auto lg:w-[50%]">
          <HeroCanvas
            labels={{ front: t.front, back: t.back }}
            hint={{ pointer: t.markHint, touch: t.markHintTouch }}
            className="intro-fade h-full w-full"
          />
        </div>

        {/* Name */}
        <h1 className="pointer-events-none relative mt-auto pt-4 text-[clamp(4.25rem,15.4vw,15.5rem)] leading-[0.82] font-medium tracking-[-0.065em]">
          <span className="intro-line block">
            <span style={d(0.05)}>{t.titleLines[0]}</span>
          </span>
          <span className="intro-line block pl-[0.06em] lg:pl-[1.1em]">
            <span style={d(0.14)}>
              {t.titleLines[1]}
              <span className="text-violet-bright">.</span>
            </span>
          </span>
          <span className="sr-only"> — {t.eyebrow}</span>
        </h1>

        {/* Bottom row */}
        <div className="mt-8 grid grid-cols-12 gap-x-6 gap-y-8 border-t hairline pt-6 pb-8 md:mt-10 md:pb-10">
          <div className="intro-fade col-span-12 md:col-span-7 lg:col-span-5" style={d(0.35)}>
            <p className="max-w-[46ch] text-[1.0625rem] leading-relaxed text-fg-muted md:text-lg">{t.lead}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`/${locale}#work`}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-fg pr-4 pl-6 text-[0.9375rem] font-medium text-ink-950 transition-colors hover:bg-white"
              >
                {t.ctaPrimary}
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
              <a
                href={resume.href}
                download={resume.download}
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/12 pr-4 pl-6 text-[0.9375rem] font-medium text-fg transition-colors hover:border-white/25 hover:bg-white/[0.04]"
              >
                {t.ctaSecondary}
                <DownloadIcon className="h-4 w-4 text-fg-muted transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          <dl className="intro-fade col-span-12 grid grid-cols-2 gap-6 self-end md:col-span-5 lg:col-span-4 lg:col-start-9" style={d(0.45)}>
            <div>
              <dt className="eyebrow">{t.nowLabel}</dt>
              <dd className="mt-2 text-sm leading-snug text-fg">{t.now}</dd>
            </div>
            <div>
              <dt className="eyebrow">{t.previouslyLabel}</dt>
              <dd className="mt-2 text-sm leading-snug text-fg">{t.previously}</dd>
            </div>
          </dl>
        </div>

      </div>

    </section>
  );
}

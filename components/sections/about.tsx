import Image from "next/image";
import type { Dictionary } from "@/lib/dictionaries/pt";
import type { Locale } from "@/lib/i18n";
import { resumes } from "@/lib/site";
import { images } from "@/lib/generated/images";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";
import { TiltCard } from "@/components/ui/tilt-card";
import { DownloadIcon } from "@/components/ui/icons";

export function About({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.about;
  const [lede, ...paragraphs] = t.paragraphs;

  return (
    <section id="about" aria-labelledby="about-title" className="shell scroll-mt-20 py-24 md:py-32">
      <SectionHeading id="about-title" index="01" label={t.label} title={t.title} />

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-24">
        {/* Portrait */}
        <div className="col-span-12 sm:col-span-8 sm:col-start-3 md:col-span-6 md:col-start-1 lg:col-span-5">
          <Reveal className="lg:sticky lg:top-28">
            <TiltCard className="rounded-[1.25rem]" max={5}>
              <figure className="relative overflow-hidden rounded-[1.25rem] border border-white/[0.07] bg-[#2d2b2b]">
                <Image
                  src={images.portrait.src}
                  width={images.portrait.width}
                  height={images.portrait.height}
                  alt={t.photoAlt}
                  sizes="(min-width: 1024px) 38vw, (min-width: 768px) 50vw, 90vw"
                  placeholder="blur"
                  blurDataURL={images.portrait.blurDataURL}
                  className="aspect-[5/6] h-auto w-full object-cover object-top"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <span className="text-sm font-medium tracking-tight text-white">{t.photoCaption}</span>
                  <span className="font-mono text-[0.625rem] tracking-[0.14em] text-white/60 uppercase">SP — BR</span>
                </figcaption>
                {/* Registration marks */}
                <span aria-hidden="true" className="absolute top-4 left-4 h-3 w-3 border-t border-l border-white/40" />
                <span aria-hidden="true" className="absolute top-4 right-4 h-3 w-3 border-t border-r border-white/40" />
              </figure>
            </TiltCard>
          </Reveal>
        </div>

        {/* Story */}
        <div className="col-span-12 md:col-span-6 lg:col-span-6 lg:col-start-7">
          <Reveal as="p" className="text-[clamp(1.25rem,1.9vw,1.6rem)] leading-[1.45] tracking-[-0.015em] text-fg text-pretty">
            {lede}
          </Reveal>
          {paragraphs.map((paragraph, i) => (
            <Reveal key={i} as="p" delay={80 * (i + 1)} className="mt-6 max-w-[62ch] leading-relaxed text-fg-muted text-pretty">
              {paragraph}
            </Reveal>
          ))}

          <Reveal as="dl" className="mt-14 grid grid-cols-1 border-t hairline sm:grid-cols-2">
            {t.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1.5 border-b hairline py-4 sm:pr-6">
                <dt className="eyebrow">{fact.label}</dt>
                <dd className="text-[0.9375rem] text-fg">{fact.value}</dd>
              </div>
            ))}
          </Reveal>

          <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 xl:grid-cols-4">
            {t.stats.map((stat, i) => (
              <Reveal as="li" key={stat.label} delay={i * 70}>
                <p className="text-[clamp(3rem,5vw,4.25rem)] leading-none font-medium tracking-[-0.05em]">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 max-w-[16ch] text-sm leading-snug text-fg-muted">{stat.label}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-14 flex flex-col gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow">{t.resumeTitle}</p>
              <p className="mt-1.5 text-sm text-fg-muted">Gabriel Mancini Pinheiro · {t.resumeHint}</p>
            </div>
            <div className="flex gap-2">
              {(["pt", "en"] as const).map((lang) => (
                <a
                  key={lang}
                  href={resumes[lang].href}
                  download={resumes[lang].download}
                  hrefLang={lang === "pt" ? "pt-BR" : "en"}
                  className={
                    "group inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors " +
                    (lang === locale
                      ? "bg-fg text-ink-950 hover:bg-white"
                      : "border border-white/12 text-fg hover:border-white/25 hover:bg-white/[0.04]")
                  }
                >
                  {lang === "pt" ? t.resumePt : t.resumeEn}
                  <DownloadIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

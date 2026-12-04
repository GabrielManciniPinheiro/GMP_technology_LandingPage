import type { Dictionary } from "@/lib/dictionaries/pt";
import type { Locale } from "@/lib/i18n";
import { person, resumes } from "@/lib/site";
import { GmpMark } from "@/components/ui/gmp-mark";
import { ArrowUp, ArrowUpRight } from "@/components/ui/icons";
import { LocalTime } from "@/components/site/local-time";
import { SECTIONS } from "@/components/site/sections";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.footer;
  const home = `/${locale}`;

  return (
    <footer className="relative overflow-hidden border-t hairline pt-20 md:pt-28">
      <div className="shell">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <GmpMark className="h-9 w-9" />
            <p className="mt-6 max-w-xs text-lg leading-snug tracking-tight text-fg-muted">{t.tagline}</p>
          </div>

          <nav aria-label={t.navTitle} className="md:col-span-2 md:col-start-7">
            <h2 className="eyebrow mb-5">{t.navTitle}</h2>
            <ul className="space-y-2.5 text-sm">
              {SECTIONS.map((id) => (
                <li key={id}>
                  <a href={`${home}#${id}`} className="text-fg-muted transition-colors hover:text-fg">
                    {dict.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h2 className="eyebrow mb-5">{t.contactTitle}</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${person.email}`} className="text-fg-muted transition-colors hover:text-fg">
                  E-mail
                </a>
              </li>
              <li>
                <a href={person.linkedin} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-fg">
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a href={person.github} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-fg">
                  GitHub <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="eyebrow mb-5">{t.resumeTitle}</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={resumes.pt.href} download={resumes.pt.download} className="text-fg-muted transition-colors hover:text-fg">
                  {dict.about.resumePt} <span className="font-mono text-[0.625rem] text-fg-faint">PDF</span>
                </a>
              </li>
              <li>
                <a href={resumes.en.href} download={resumes.en.download} className="text-fg-muted transition-colors hover:text-fg">
                  {dict.about.resumeEn} <span className="font-mono text-[0.625rem] text-fg-faint">PDF</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t hairline py-6 font-mono text-[0.6875rem] tracking-wider text-fg-subtle uppercase">
          <p>{t.rights}</p>
          <p className="hidden lg:block">{t.builtWith}</p>
          <div className="flex items-center gap-6">
            <p className="flex items-center gap-2">
              {t.localTime} <LocalTime className="text-fg-muted tabular-nums" />
            </p>
            <a href={`${home}#top`} className="group inline-flex items-center gap-1.5 text-fg-muted transition-colors hover:text-fg">
              {t.backToTop}
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the bottom edge. */}
      <div aria-hidden="true" className="pointer-events-none select-none">
        <p className="footer-wordmark -mb-[0.2em] text-center text-[14.6vw] leading-[0.8] font-medium tracking-[-0.06em] whitespace-nowrap">
          Gabriel Mancini
        </p>
      </div>
    </footer>
  );
}

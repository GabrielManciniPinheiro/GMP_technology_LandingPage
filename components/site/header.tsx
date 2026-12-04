"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLenis } from "lenis/react";
import type { Dictionary } from "@/lib/dictionaries/pt";
import { localeLabel, locales, type Locale } from "@/lib/i18n";
import { person } from "@/lib/site";
import { cn } from "@/lib/utils";
import { GmpMark } from "@/components/ui/gmp-mark";
import { ArrowUpRight, CloseIcon, GitHubIcon, LinkedInIcon, MenuIcon } from "@/components/ui/icons";
import { LocalTime } from "@/components/site/local-time";
import { SECTIONS, type SectionId } from "@/components/site/sections";


type HeaderProps = {
  locale: Locale;
  nav: Dictionary["nav"];
  a11y: Dictionary["a11y"];
};

export function Header({ locale, nav, a11y }: HeaderProps) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const lastY = useRef(0);
  const other = locales.find((l) => l !== locale)!;

  // Hide while scrolling down, show on any upward scroll.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > 320);
        lastY.current = y;
      }
      setScrolled(y > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scrollspy: the section crossing the middle of the viewport is "active".
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const elements = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    elements.forEach((el) => io.observe(el));
    const top = new IntersectionObserver(([entry]) => entry.isIntersecting && setActive(null), {
      rootMargin: "0px 0px -60% 0px",
    });
    const hero = document.getElementById("top");
    if (hero) top.observe(hero);
    return () => {
      io.disconnect();
      top.disconnect();
    };
  }, []);

  // Menu: lock scroll, close on Escape.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  const home = `/${locale}`;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[translate,background-color,border-color,backdrop-filter] duration-500 ease-out-expo",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          scrolled && !open
            ? "border-b border-white/[0.06] bg-ink-950/70 backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent",
        )}
      >
        <div className="shell flex h-16 items-center gap-6 md:h-[4.5rem]">
          <a href={`${home}#top`} aria-label={a11y.home} className="group flex items-center gap-3">
            <GmpMark className="h-6 w-6 transition-transform duration-700 ease-out-expo group-hover:rotate-180" />
            <span className="text-[0.9375rem] font-medium tracking-tight">{person.shortName}</span>
          </a>

          <nav aria-label={a11y.mainNav} className="mx-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {SECTIONS.map((id, i) => (
                <li key={id}>
                  <a
                    href={`${home}#${id}`}
                    aria-current={active === id ? "true" : undefined}
                    className={cn(
                      "group relative flex items-baseline gap-1.5 rounded-full px-3.5 py-2 text-sm transition-colors duration-300",
                      active === id ? "text-fg" : "text-fg-muted hover:text-fg",
                    )}
                  >
                    <span className="font-mono text-[0.625rem] text-fg-faint transition-colors group-hover:text-violet-soft group-aria-[current]:text-violet-soft">
                      0{i + 1}
                    </span>
                    {nav[id]}
                    <span
                      className={cn(
                        "absolute inset-x-3.5 -bottom-px h-px origin-left bg-violet-bright transition-transform duration-500 ease-out-expo",
                        active === id ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <p className="hidden items-center gap-2 pr-2 font-mono text-[0.6875rem] tracking-wider text-fg-subtle xl:flex">
              <span className="sr-only">{a11y.localTime}:</span>
              <span aria-hidden="true">SP</span>
              <LocalTime className="text-fg-muted tabular-nums" />
            </p>

            <a
              href={`/${other}`}
              hrefLang={other === "pt" ? "pt-BR" : "en"}
              lang={other === "pt" ? "pt-BR" : "en"}
              aria-label={`${a11y.switchTo} ${localeLabel[other]}`}
              className="hidden h-9 items-center rounded-full border border-white/10 px-1 font-mono text-[0.6875rem] tracking-wider sm:flex"
            >
              {locales.map((l) => (
                <span
                  key={l}
                  className={cn(
                    "rounded-full px-2.5 py-1 uppercase transition-colors",
                    l === locale ? "bg-white/10 text-fg" : "text-fg-subtle hover:text-fg",
                  )}
                >
                  {l}
                </span>
              ))}
            </a>

            <a
              href={`${home}#contact`}
              className="group hidden h-9 items-center gap-1.5 rounded-full bg-fg pr-3 pl-4 text-sm font-medium text-ink-950 transition-colors hover:bg-white md:flex"
            >
              {nav.cta}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? a11y.closeMenu : a11y.openMenu}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-fg lg:hidden"
            >
              {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-40 flex flex-col bg-ink-950 pt-20 lg:hidden"
        data-lenis-prevent=""
      >
        <nav aria-label={a11y.mainNav} className="shell flex-1 overflow-y-auto">
          <ul className="border-t hairline">
            {SECTIONS.map((id, i) => (
              <li key={id} className="menu-item border-b hairline" style={{ "--i": i } as CSSProperties}>
                <a
                  href={`${home}#${id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-4 text-[clamp(2rem,9vw,3rem)] leading-none font-medium tracking-[-0.04em]"
                >
                  {nav[id]}
                  <span className="font-mono text-xs tracking-wider text-fg-subtle">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="shell flex items-center justify-between gap-4 border-t hairline py-5">
          <a href={`/${other}`} hrefLang={other} className="font-mono text-xs tracking-wider text-fg-muted uppercase">
            {localeLabel[other]}
          </a>
          <div className="flex items-center gap-2">
            <a href={person.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-full border border-white/10">
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-white/10">
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

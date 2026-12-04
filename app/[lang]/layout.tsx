import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { getDictionary, getLocale } from "@/lib/get-dictionary";
import { htmlLang, locales, ogLocale } from "@/lib/i18n";
import { person, siteUrl } from "@/lib/site";
import { DocumentFlags } from "@/components/site/document-flags";
import { Preloader } from "@/components/site/preloader";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { RevealObserver } from "@/components/site/reveal-observer";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { ScrollProgress } from "@/components/site/scroll-progress";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();

  return {
    metadataBase: new URL(siteUrl),
    title: { default: dict.meta.title, template: `%s — ${person.shortName}` },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    authors: [{ name: person.name, url: siteUrl }],
    creator: person.name,
    alternates: {
      canonical: `/${locale}`,
      languages: { "pt-BR": "/pt", en: "/en", "x-default": "/pt" },
    },
    openGraph: {
      type: "profile",
      firstName: "Gabriel",
      lastName: "Mancini Pinheiro",
      url: `/${locale}`,
      siteName: person.name,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
    twitter: { card: "summary_large_image", title: dict.meta.title, description: dict.meta.description },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#050507",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    <html
      lang={htmlLang[locale]}
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body>
        <DocumentFlags />
        <Preloader caption={dict.preloader.caption} name={person.shortName} />
        <a
          href="#main"
          className="sr-only z-[90] rounded-full bg-fg px-4 py-2 text-sm font-medium text-ink-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {dict.a11y.skip}
        </a>
        <SmoothScroll />
        <RevealObserver />
        <ScrollProgress />
        <Header locale={locale} nav={dict.nav} a11y={dict.a11y} />
        {children}
        <Footer locale={locale} dict={dict} />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}

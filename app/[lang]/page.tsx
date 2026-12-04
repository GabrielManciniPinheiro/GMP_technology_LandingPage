import { getDictionary, getLocale } from "@/lib/get-dictionary";
import { htmlLang } from "@/lib/i18n";
import { person, siteUrl } from "@/lib/site";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Approach } from "@/components/sections/approach";
import { Stack } from "@/components/sections/stack";
import { Contact } from "@/components/sections/contact";

// The portfolio itself must be fully prerendered (unknown paths are handled by
// [...rest], which is why this isn't set on the layout).
export const ensureStatic = "navigation";

export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: htmlLang[locale],
    url: `${siteUrl}/${locale}`,
    mainEntity: {
      "@type": "Person",
      name: person.name,
      alternateName: person.shortName,
      jobTitle: person.role,
      email: `mailto:${person.email}`,
      image: `${siteUrl}${person.photo}`,
      url: `${siteUrl}/${locale}`,
      sameAs: [person.linkedin, person.github],
      address: { "@type": "PostalAddress", addressLocality: person.city, addressRegion: person.region, addressCountry: "BR" },
      knowsLanguage: ["pt-BR", "en", "es"],
      knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "Java", "Spring Boot", "Python", "Microservices"],
      alumniOf: { "@type": "EducationalOrganization", name: "Inteli" },
    },
  };

  return (
    <main id="main">
      <script
        type="application/ld+json"
        // JSON-LD is static data from this repo; "<" is escaped so it can't close the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero dict={dict} locale={locale} />
      <Marquee dict={dict} />
      <About dict={dict} locale={locale} />
      <Experience dict={dict} />
      <Projects dict={dict} />
      <Approach dict={dict} />
      <Stack dict={dict} locale={locale} />
      <Contact dict={dict} />
    </main>
  );
}

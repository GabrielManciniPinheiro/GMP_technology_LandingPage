import type { Dictionary } from "@/lib/dictionaries/pt";
import type { Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/section-heading";
import { StackExplorer } from "@/components/sections/stack-explorer";

export function Stack({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.stack;

  return (
    <section id="stack" aria-labelledby="stack-title" className="shell scroll-mt-20 py-24 md:py-32">
      <SectionHeading id="stack-title" index="05" label={t.label} title={t.title} intro={t.intro} />
      <StackExplorer labels={t} locale={locale} />
    </section>
  );
}

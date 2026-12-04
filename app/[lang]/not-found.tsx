import { getDictionary, getLocale } from "@/lib/get-dictionary";
import { GmpMark } from "@/components/ui/gmp-mark";
import { ArrowRight } from "@/components/ui/icons";

export default async function NotFound() {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    <main id="main" className="shell flex min-h-[80svh] flex-col justify-center pt-28 pb-20">
      <GmpMark className="h-10 w-10" />
      <p className="eyebrow mt-10 text-violet-soft">404</p>
      <h1 className="mt-4 max-w-[16ch] text-[clamp(2.75rem,7vw,6rem)] leading-[0.95] font-medium tracking-[-0.05em]">
        {dict.notFound.title}
      </h1>
      <p className="mt-6 max-w-md text-lg text-fg-muted">{dict.notFound.text}</p>
      <a
        href={`/${locale}`}
        className="group mt-10 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-fg pr-5 pl-6 font-medium text-ink-950 transition-colors hover:bg-white"
      >
        {dict.notFound.back}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </a>
    </main>
  );
}

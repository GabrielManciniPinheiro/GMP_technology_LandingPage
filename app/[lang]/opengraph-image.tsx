import { ImageResponse } from "next/og";
import { hasLocale, locales } from "@/lib/i18n";
import { MARK_CENTER, MARK_PATH, MARK_VIEWBOX } from "@/lib/gmp-mark";
import pt from "@/lib/dictionaries/pt";
import en from "@/lib/dictionaries/en";

export const alt = "Gabriel Mancini — Full-Stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = hasLocale(lang) && lang === "en" ? en : pt;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(circle at 85% 20%, #1d1550 0%, #07070a 55%)",
          color: "#f4f4f6",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <svg width="88" height="88" viewBox={MARK_VIEWBOX}>
            <path d={MARK_PATH} fill="#e9e9ee" />
            <path d={MARK_PATH} fill="#5432ff" transform={`rotate(180 ${MARK_CENTER.x} ${MARK_CENTER.y})`} />
          </svg>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: "#a6a6b2", textTransform: "uppercase" }}>
            {dict.hero.location}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 600, letterSpacing: -6, lineHeight: 0.95 }}>Gabriel Mancini</div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 36, color: "#a898ff" }}>{dict.hero.eyebrow}</div>
          <div style={{ display: "flex", marginTop: 14, fontSize: 26, color: "#a6a6b2" }}>
            React · Next.js · TypeScript · Node.js · Java
          </div>
        </div>
      </div>
    ),
    size,
  );
}

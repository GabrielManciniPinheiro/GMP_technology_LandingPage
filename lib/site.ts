/**
 * Public, non-translated facts about the site and its owner.
 * Everything here is already published on the previous site or in the CVs.
 */

function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  // Set automatically by Vercel at build time.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export const person = {
  name: "Gabriel Mancini Pinheiro",
  shortName: "Gabriel Mancini",
  role: "Full-Stack Software Engineer",
  email: "gabrielmp2709@gmail.com",
  city: "São Paulo",
  region: "SP",
  country: "Brasil",
  timeZone: "America/Sao_Paulo",
  github: "https://github.com/GabrielManciniPinheiro",
  linkedin: "https://www.linkedin.com/in/gabriel-mancin-pinheiro",
  photo: "/assets/foto-perfil.png",
} as const;

export const resumes = {
  pt: { href: "/CV_Gabriel_Mancin_PTBR_React_Typescript_pdf.pdf", download: "CV_Gabriel_Mancini_PTBR.pdf" },
  en: { href: "/CV_Gabriel_Mancin_English_React_Typescript.pdf", download: "CV_Gabriel_Mancini_English.pdf" },
} as const;

/** Contact form endpoint (same Formspree form used by the previous site). */
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/xlgdaeva";

/** São Paulo, for the globe. */
export const SAO_PAULO: [number, number] = [-23.5505, -46.6333];

import type { StaticImageData } from "next/image";
import purpletech from "@/public/assets/PurpleTechBanner.jpg";
import fastfoods from "@/public/assets/fastfoodsbanner2.png";
import barber from "@/public/assets/barberbanner.png";
import wellness from "@/public/assets/wellnessbanner.png";
import crm from "@/public/assets/banner_crm.png";
import landing from "@/public/assets/landing_roberta_banner.png";
import type { Dictionary } from "@/lib/dictionaries/pt";

export type ProjectId = keyof Dictionary["work"]["projects"];

export type Project = {
  id: ProjectId;
  url: string;
  domain: string;
  image: StaticImageData;
  /** Background behind the screenshot, picked from the screenshot itself. */
  surface: string;
  /** object-position for the screenshot crop. */
  focus?: string;
};

/** Order = order on the page (most technical first). */
export const projects: Project[] = [
  {
    id: "purpletech",
    url: "https://purpletechstore.gmpsaas.com/",
    domain: "purpletechstore.gmpsaas.com",
    image: purpletech,
    surface: "#0c0c0e",
  },
  {
    id: "fastfoods",
    url: "https://fastfoods.gmpsaas.com/gmp-fastfoods",
    domain: "fastfoods.gmpsaas.com",
    image: fastfoods,
    surface: "#2a2a2a",
  },
  {
    id: "barber",
    url: "https://barber.gmpsaas.com/",
    domain: "barber.gmpsaas.com",
    image: barber,
    surface: "#2a2a2a",
  },
  {
    id: "wellness",
    url: "https://wellness.gmpsaas.com/",
    domain: "wellness.gmpsaas.com",
    image: wellness,
    surface: "#fafaf9",
    focus: "50% 0%",
  },
  {
    id: "crm",
    url: "https://netopratas.gmpsaas.com/",
    domain: "netopratas.gmpsaas.com",
    image: crm,
    surface: "#f4f6fa",
    focus: "0% 0%",
  },
  {
    id: "landing",
    url: "https://landing_page_roberta.gmpsaas.com/",
    domain: "landing_page_roberta.gmpsaas.com",
    image: landing,
    surface: "#2b2f36",
  },
];

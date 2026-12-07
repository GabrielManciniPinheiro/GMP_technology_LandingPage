import type { ImageName } from "@/lib/generated/images";
import type { Dictionary } from "@/lib/dictionaries/pt";

export type ProjectId = keyof Dictionary["work"]["projects"];

export type Project = {
  id: ProjectId;
  url: string;
  domain: string;
  /** Pre-rendered screenshot (scripts/optimize-images.mjs). */
  image: ImageName;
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
    image: "purpletech",
    surface: "#0c0c0e",
  },
  {
    id: "fastfoods",
    url: "https://fastfoods.gmpsaas.com/gmp-fastfoods",
    domain: "fastfoods.gmpsaas.com",
    image: "fastfoods",
    surface: "#2a2a2a",
  },
  {
    id: "barber",
    url: "https://barber.gmpsaas.com/",
    domain: "barber.gmpsaas.com",
    image: "barber",
    surface: "#2a2a2a",
  },
  {
    id: "wellness",
    url: "https://wellness.gmpsaas.com/",
    domain: "wellness.gmpsaas.com",
    image: "wellness",
    surface: "#fafaf9",
    focus: "50% 0%",
  },
  {
    id: "crm",
    url: "https://netopratas.gmpsaas.com/",
    domain: "netopratas.gmpsaas.com",
    image: "crm",
    surface: "#f4f6fa",
    focus: "0% 0%",
  },
  {
    id: "landing",
    url: "https://roberta-gerenteparcerias.gmpsaas.com/",
    domain: "roberta-gerenteparcerias.gmpsaas.com",
    image: "landing",
    surface: "#2b2f36",
  },
];

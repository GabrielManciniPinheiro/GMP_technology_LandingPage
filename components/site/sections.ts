/** In-page section ids, in page order (shared by the header, footer and page). */
export const SECTIONS = ["about", "experience", "work", "approach", "stack", "contact"] as const;
export type SectionId = (typeof SECTIONS)[number];

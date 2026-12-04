/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export type YearMonth = { year: number; month: number };

/** Inclusive number of months between two year-months (Jun/2024–Mar/2026 → 22). */
export function monthsBetween(start: YearMonth, end: YearMonth) {
  return (end.year - start.year) * 12 + (end.month - start.month) + 1;
}

/**
 * Split a string marked with *emphasis* into segments.
 * "Real products, *in production*." → [{text:"Real products, ", em:false}, {text:"in production", em:true}, …]
 */
export function parseEmphasis(input: string) {
  return input
    .split("*")
    .map((text, i) => ({ text, em: i % 2 === 1 }))
    .filter((segment) => segment.text.length > 0);
}

/** Plain text version of an *emphasis*-marked string. */
export const stripEmphasis = (input: string) => input.replaceAll("*", "");

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

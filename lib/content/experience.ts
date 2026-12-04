import type { Dictionary } from "@/lib/dictionaries/pt";
import { monthsBetween, type YearMonth } from "@/lib/utils";

export type RoleId = keyof Dictionary["experience"]["roles"];

/** A start date may be known only to the year; the month is then left out of the period. */
export type RoleStart = YearMonth | { year: number; month?: undefined };

export type Role = {
  id: RoleId;
  company: string;
  start: RoleStart;
  end: YearMonth | null;
  stack: string[];
};

// Dates exactly as in the CV. The group/partner line and the copy live in the dictionaries.
export const roles: Role[] = [
  {
    id: "lenovo",
    company: "Lenovo",
    // Current temporary role (with Inteli). Only the year is known so far: add the month when confirmed.
    start: { year: 2026 },
    end: null,
    stack: [],
  },
  {
    id: "f1st",
    company: "F1st Digital Services",
    start: { year: 2024, month: 6 },
    end: { year: 2026, month: 3 },
    stack: ["Java", "Spring Boot", "Node.js", "TypeScript", "React", "Microservices", "ETL / Lakehouse"],
  },
  {
    id: "stefanini",
    company: "Stefanini",
    start: { year: 2024, month: 1 },
    end: { year: 2024, month: 6 },
    stack: ["Python", "LLMs", "React", "Node.js", "TypeScript"],
  },
  {
    id: "pwc",
    company: "PwC",
    start: { year: 2022, month: 11 },
    end: { year: 2023, month: 12 },
    stack: ["Python", "Angular", "React", "React Native", "Node.js", "PostgreSQL"],
  },
];

type DurationWords = Dictionary["experience"]["duration"];

/** "1 ano e 10 meses" / "1 yr 10 mos". */
export function formatDuration(start: YearMonth, end: YearMonth, words: DurationWords) {
  const total = monthsBetween(start, end);
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} ${years === 1 ? words.year : words.years}`);
  if (months) parts.push(`${months} ${months === 1 ? words.month : words.months}`);
  return parts.join(words.and ? ` ${words.and} ` : " ");
}

export function formatYearMonth(date: RoleStart, monthNames: readonly string[]) {
  return date.month === undefined ? String(date.year) : `${monthNames[date.month - 1]} ${date.year}`;
}

export function hasMonth(date: RoleStart): date is YearMonth {
  return date.month !== undefined;
}

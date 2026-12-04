import { MARK_CENTER, MARK_COLORS, MARK_PATH, MARK_VIEWBOX } from "@/lib/gmp-mark";

type GmpMarkProps = {
  className?: string;
  /** "inverse" swaps the graphite stroke for a light one, for dark backgrounds. */
  tone?: "brand" | "inverse" | "mono";
  title?: string;
};

const LIGHT = "#e9e9ee";

export function GmpMark({ className, tone = "inverse", title }: GmpMarkProps) {
  const first = tone === "brand" ? MARK_COLORS.graphite : tone === "mono" ? "currentColor" : LIGHT;
  const second = tone === "mono" ? "currentColor" : MARK_COLORS.violet;

  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={MARK_PATH} fill={first} />
      <path d={MARK_PATH} fill={second} transform={`rotate(180 ${MARK_CENTER.x} ${MARK_CENTER.y})`} />
    </svg>
  );
}

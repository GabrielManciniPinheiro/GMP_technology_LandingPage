import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn, parseEmphasis } from "@/lib/utils";

/**
 * Scroll reveal without client JavaScript in the component itself: the global
 * <RevealObserver> sets `data-inview` and CSS does the rest. Content stays
 * visible when JavaScript is off (see globals.css).
 */
export function Reveal({
  as: Tag = "div",
  delay = 0,
  className,
  children,
  ...rest
}: {
  as?: ElementType;
  delay?: number;
  className?: string;
  children?: ReactNode;
} & Record<string, unknown>) {
  return (
    <Tag data-reveal="" className={className} style={{ "--delay": `${delay}ms` } as CSSProperties} {...rest}>
      {children}
    </Tag>
  );
}

/** Renders "*emphasis*" segments as serif italics. */
export function Emphasis({ text }: { text: string }) {
  return (
    <>
      {parseEmphasis(text).map((segment, i) =>
        segment.em ? (
          <em key={i} className="emph not-italic">
            {segment.text}
          </em>
        ) : (
          segment.text
        ),
      )}
    </>
  );
}

/** Heading whose words rise out of a mask, one after another. */
export function RevealWords({
  as: Tag = "h2",
  text,
  className,
  delay = 0,
  id,
}: {
  as?: ElementType;
  text: string;
  className?: string;
  delay?: number;
  id?: string;
}) {
  let index = 0;
  const segments = parseEmphasis(text);

  return (
    <Tag id={id} data-reveal="words" className={className} style={{ "--delay": `${delay}ms` } as CSSProperties}>
      {segments.map((segment, s) =>
        segment.text.split(/(\s+)/).map((word, w) => {
          if (!word) return null;
          if (/^\s+$/.test(word)) return " ";
          const i = index++;
          return (
            <span key={`${s}-${w}`} className="word">
              <span
                className={cn(segment.em && "emph")}
                style={{ "--i": i } as CSSProperties}
              >
                {word}
              </span>
            </span>
          );
        }),
      )}
    </Tag>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import { person } from "@/lib/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: person.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

const getSnapshot = () => formatter.format(Date.now());
// Prerendered HTML can't know the time; hydrate with a placeholder.
const getServerSnapshot = () => "--:--";

/** Current time in São Paulo, e.g. "14:32". */
export function LocalTime({ className }: { className?: string }) {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <time className={className} suppressHydrationWarning>
      {time}
    </time>
  );
}

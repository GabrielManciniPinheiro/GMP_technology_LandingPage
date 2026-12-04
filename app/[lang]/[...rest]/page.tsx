import { notFound } from "next/navigation";

// This segment only ever renders the not-found UI, so there is no navigation
// to validate for instant rendering.
export const instant = false;

// Any unknown path under /pt or /en renders the localized not-found page
// (inside the site layout) instead of the framework default.
export default function CatchAll() {
  notFound();
}

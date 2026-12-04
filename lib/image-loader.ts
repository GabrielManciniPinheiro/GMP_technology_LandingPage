"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * next/image loader for the files pre-rendered by scripts/optimize-images.mjs:
 * "/img/portrait-1a2b3c4d.webp" at 828px → "/img/portrait-1a2b3c4d-w828.webp".
 * Every URL is a plain static file, so no image optimization service is involved.
 */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  if (src.startsWith("/img/") && src.endsWith(".webp")) return src.replace(/\.webp$/, `-w${width}.webp`);
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}

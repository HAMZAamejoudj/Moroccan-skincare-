import manifest from "./image-manifest.json";

type Entry = { w: number; h: number; widths: number[] };
const MANIFEST = manifest as Record<string, Entry>;

/**
 * Custom next/image loader for static export (cPanel).
 * Maps a requested width to the closest pre-generated WebP variant produced by
 * scripts/optimize-images.mjs. Unknown sources (SVG, external URLs) pass through.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
  const entry = MANIFEST[src];
  if (!entry) return src;
  const chosen = entry.widths.find((w) => w >= width) ?? entry.widths[entry.widths.length - 1];
  return `/_img${src.replace(/\.[^.]+$/, "")}-${chosen}.webp?v=2`;
}

/** Intrinsic dimensions, used to reserve space and prevent layout shift. */
export function getImageSize(src: string): { width: number; height: number } | undefined {
  const e = MANIFEST[src];
  return e ? { width: e.w, height: e.h } : undefined;
}

import { BLUR_MAP } from "@/data/blur-map";

/**
 * Blur-up placeholder for local /public images. Falls back to a neutral
 * dark swatch for URLs without a generated thumbnail (e.g. a future
 * Admin-DB product image), so `placeholder="blur"` stays safe to apply.
 */
const FALLBACK =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwcJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPDIzNP/AABEIAAEAAQMBIgACEQEDEQH/xAAVAAEBAAAAAAAAAAAAAAAAAAAAB//EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AmgA//9k=";

export function getBlur(src: string): string {
  return BLUR_MAP[src] ?? FALLBACK;
}

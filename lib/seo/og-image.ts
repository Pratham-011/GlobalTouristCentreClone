/** 1200x630 share image made from a site image by scripts/generate-og-images.py. */
export function ogImage(src: string): string {
  const name = src
    .replace(/^\/assets\//, "")
    .replace(/\.[a-z]+$/i, "")
    .replace(/[^a-z0-9]+/gi, "-")
    .toLowerCase();
  return `/assets/og/${name}.jpg`;
}

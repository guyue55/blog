export type TocItem = {
  depth: number;
  slug: string;
  text: string;
};

export function buildTocFromHeadings(headings: Array<{ depth: number; slug: string; text: string }>) {
  return headings
    .filter((heading) => heading.depth >= 2 && heading.depth <= 3)
    .map((heading) => ({
      depth: heading.depth,
      slug: heading.slug,
      text: heading.text,
    }));
}

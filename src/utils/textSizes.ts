// The text sizes offered in the CMS (.pages.yml lists the same names). Normal is the original design.
const scales: Record<string, number> = { 'Extra small': 0.7, Small: 0.85, Normal: 1, Large: 1.2, 'Extra large': 1.45 };

// For event page headings, which can hold long words.
export const longestWord = (heading: string) => `--letters: ${Math.max(1, ...heading.split(/\s+/).map((w) => w.length))}`;

// A `style` for a section: site.css multiplies its title and text sizes by these.
export function textSizes(sizes: { title?: string; text?: string }) {
  const title = scales[sizes.title ?? ''] ?? 1;
  const text = scales[sizes.text ?? ''] ?? 1;
  return (title === 1 && text === 1) ? undefined : `--title: ${title}; --text: ${text}`;
}

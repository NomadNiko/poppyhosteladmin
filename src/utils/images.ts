// Sizes offered to browsers, which pick the smallest one that suits the space and screen.
export const widths = [240, 320, 480, 640, 800, 960, 1200, 1600];
export const quality = 50;
// Large photos with text over them are tinted, so they can be compressed further.
export const coverQuality = 42;

// Builds a `sizes` value from the space a picture fills: `phone` in vw, `desktop` in px.
// Very sharp phone screens (3x) get a 2x picture: it looks the same and is about half the download.
export function sizes(phone: number, desktop: number, breakpoint = 736) {
  const small = `(max-width: ${breakpoint}px)`;
  return `${small} and (min-resolution: 2.5dppx) ${Math.round(phone * 0.67)}vw, ${small} ${Math.round(phone)}vw, ${Math.round(desktop)}px`;
}

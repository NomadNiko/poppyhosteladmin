// Once the page itself has loaded, quietly download the pictures visitors have not reached yet,
// so carousels and the events board never show a photo loading.
export const pageLoaded = new Promise<void>((resolve) => {
  if (document.readyState === 'complete') resolve();
  else window.addEventListener('load', () => resolve(), { once: true });
});

const finished = (img: HTMLImageElement) =>
  img.complete ? Promise.resolve() : new Promise<void>((resolve) => {
    img.addEventListener('load', () => resolve(), { once: true });
    img.addEventListener('error', () => resolve(), { once: true });
  });

let own: Promise<unknown> | undefined;
export function preloadPage() {
  return (own ??= pageLoaded.then(() => {
    const images = [...document.querySelectorAll<HTMLImageElement>('.slides img, .week img')];
    for (const img of images) {
      img.fetchPriority = 'low';
      img.loading = 'eager';
    }
    return Promise.all(images.map(finished));
  }));
}

// Then the carousels on other pages, one page at a time. Skipped when the visitor has asked to save data.
export async function preloadCarousels(pages: string[]) {
  await preloadPage();
  if ((navigator as any).connection?.saveData) return;
  for (const page of pages) {
    try {
      const html = await (await fetch(page)).text();
      const images = [...new DOMParser().parseFromString(html, 'text/html').querySelectorAll('.slides img')];
      await Promise.all(images.map((source) => {
        const img = new Image();
        img.fetchPriority = 'low';
        img.sizes = source.getAttribute('sizes') ?? '';
        img.srcset = source.getAttribute('srcset') ?? '';
        img.src = source.getAttribute('src') ?? '';
        return finished(img);
      }));
    } catch { /* Offline or blocked: that page simply loads its photos as usual. */ }
  }
}

// Sends clicks to Google Analytics or Tag Manager when one of them is on the page; otherwise does nothing.
// Page visits are counted by the analytics tool itself.
document.addEventListener('click', (event) => {
  const link = (event.target as Element).closest?.<HTMLAnchorElement>('a[href]');
  if (!link) return;
  const outbound = /cloudbeds\.com/.test(link.href) ? 'booking_engine_click' : /instagram\.com/.test(link.href) ? 'instagram_click' : undefined;
  const name = link.dataset.track;
  if (!name && !outbound) return;
  const { gtag, dataLayer } = window as unknown as { gtag?: (...a: unknown[]) => void; dataLayer?: unknown[] };
  for (const event of [name, outbound]) {
    if (!event) continue;
    const details = { link_url: link.href, page: location.pathname };
    if (gtag) gtag('event', event, details);
    else dataLayer?.push({ event, ...details });
  }
});

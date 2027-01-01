// Sections fade in as they are scrolled to. Without JavaScript, or when the visitor's
// device asks for less motion, everything is simply visible.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const parts = document.querySelectorAll<HTMLElement>(
    'main > section:not(.hero, .page-hero, .dates, .booking) > *:not(.cover), main > section.wrap:not(.booking) > *, .bar-rows > section > div',
  );
  const show = (part: Element) => {
    observer.unobserve(part);
    part.classList.add('shown');
    // Tidy up afterwards, so nothing is left that could affect menus or pop-ups inside.
    setTimeout(() => part.classList.remove('reveal', 'shown'), 900);
  };
  // The observer's first report says where each part is, without making the browser work out the layout early.
  const seen = new WeakSet<Element>();
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, boundingClientRect, target } of entries) {
      if (seen.has(target)) {
        if (isIntersecting) show(target);
        continue;
      }
      seen.add(target);
      if (boundingClientRect.top < innerHeight) { // already on screen
        observer.unobserve(target);
        continue;
      }
      target.classList.add('reveal');
      target.addEventListener('focusin', () => show(target), { once: true });
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  for (const part of parts) observer.observe(part);
}

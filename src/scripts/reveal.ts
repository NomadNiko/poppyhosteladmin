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
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) if (isIntersecting) show(target);
  }, { rootMargin: '0px 0px -8% 0px' });
  for (const part of parts) {
    if (part.getBoundingClientRect().top < innerHeight) continue; // already on screen
    part.classList.add('reveal');
    observer.observe(part);
    part.addEventListener('focusin', () => show(part), { once: true });
  }
}

// Pictures wait until their carousel or board is within about a screen of view, then all of them load,
// so swiping or changing day does not show a photo loading.
export function loadAhead(selector: string) {
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      for (const img of target.querySelectorAll('img')) {
        img.fetchPriority = 'low';
        img.loading = 'eager';
      }
    }
  }, { rootMargin: '100% 0px' });
  document.querySelectorAll(selector).forEach((block) => observer.observe(block));
}

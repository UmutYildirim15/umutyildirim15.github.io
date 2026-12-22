export function initRoadAndRuler(): void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Distance ruler at screen edge showing the year of the section in view
  const rulerYear = document.getElementById('ruler-year');
  const rulerLabel = document.getElementById('ruler-label');
  const rulerMarker = document.getElementById('ruler-marker');
  const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-ruler-year]'));

  // 2. Roadmap vehicle marker driving along the Experience road + lighting city signs
  const routeWrap = document.getElementById('road-route-wrap');
  const vehicle = document.getElementById('road-vehicle');
  const stops = Array.from(document.querySelectorAll<HTMLElement>('[data-road-stop]'));

  let ticking = false;

  function update(): void {
    ticking = false;
    const viewportH = window.innerHeight || 800;
    const scrollY = window.scrollY;
    const docMax = Math.max(1, document.documentElement.scrollHeight - viewportH);
    const pageProgress = Math.max(0, Math.min(1, scrollY / docMax));

    if (rulerMarker) {
      rulerMarker.style.top = `${(pageProgress * 100).toFixed(1)}%`;
    }

    // Determine active section (nearest to upper-middle viewport focus line)
    const focusY = viewportH * 0.36;
    let activeSection: HTMLElement | null = sections[0] ?? null;
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= focusY) {
        activeSection = sec;
      }
    }

    if (activeSection && rulerYear && rulerLabel) {
      const year = activeSection.dataset.rulerYear ?? '2026';
      const label = activeSection.dataset.rulerLabel ?? '';
      rulerYear.textContent = year;
      rulerLabel.textContent = label;
    }

    // Update vehicle along Experience road
    if (routeWrap && vehicle && stops.length > 0) {
      const wrapRect = routeWrap.getBoundingClientRect();
      const wrapHeight = Math.max(1, routeWrap.offsetHeight);
      const maxTravel = Math.max(0, wrapHeight - 36);

      // Map scroll position through the roadmap gently (no scroll hijacking)
      const anchorY = viewportH * 0.44;
      const rawProgress = (anchorY - wrapRect.top) / wrapHeight;
      const progress = Math.max(0, Math.min(1, rawProgress));
      const vehicleY = reducedMotion ? 14 : progress * maxTravel;

      vehicle.style.transform = `translateY(${vehicleY.toFixed(1)}px)`;

      // Light up each city sign when vehicle reaches it
      stops.forEach((stop, idx) => {
        const stopTop = stop.offsetTop;
        const reached = idx === 0 ? true : vehicleY + 28 >= stopTop;
        stop.classList.toggle('is-reached', reached);
        if (reached && activeSection?.id === 'experience' && rulerYear) {
          const stopYear = stop.dataset.stopYear;
          if (stopYear) rulerYear.textContent = stopYear;
        }
      });
    }
  }

  function onScroll(): void {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  window.requestAnimationFrame(update);
}

const BASELINE_FPS = 6.72;
const SGDA_FPS = 45;
const CYCLE_SECONDS = 3.4;

export function initFpsDemo(): void {
  const laneBase = document.getElementById('fps-lane-baseline');
  const laneSgda = document.getElementById('fps-lane-sgda');
  const dotBase = document.getElementById('fps-dot-baseline');
  const dotSgda = document.getElementById('fps-dot-sgda');
  const toggleBtn = document.getElementById('fps-toggle');
  const resetBtn = document.getElementById('fps-reset');

  if (!laneBase || !laneSgda || !dotBase || !dotSgda || !toggleBtn || !resetBtn) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let playing = !reducedMotion;
  let inView = true;
  let rafId = 0;

  let simTimeMs = 0;
  let lastNow = performance.now();
  let lastBaseFrame = -1;
  let lastSgdaFrame = -1;

  const baseIntervalMs = 1000 / BASELINE_FPS;
  const sgdaIntervalMs = 1000 / SGDA_FPS;

  function setButtonState(): void {
    if (!toggleBtn) return;
    const pauseLabel = toggleBtn.dataset.labelPause ?? 'Pause';
    const playLabel = toggleBtn.dataset.labelPlay ?? 'Play';
    toggleBtn.textContent = playing ? pauseLabel : playLabel;
    toggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
  }

  function progressAt(ms: number): number {
    // Smooth ping-pong traversal 0 -> 1 -> 0
    const cycleMs = CYCLE_SECONDS * 1000;
    const phase = (ms % (cycleMs * 2)) / cycleMs;
    return phase <= 1 ? phase : 2 - phase;
  }

  function positionDot(dot: HTMLElement, lane: HTMLElement, progress: number): void {
    const pad = 12;
    const dotWidth = 15;
    const travel = Math.max(0, lane.clientWidth - pad * 2 - dotWidth);
    const x = pad + travel * progress;
    dot.style.transform = `translateX(${x.toFixed(1)}px)`;
  }

  function drawDiscrete(force = false): void {
    if (!dotBase || !dotSgda || !laneBase || !laneSgda) return;
    const baseFrame = Math.floor(simTimeMs / baseIntervalMs);
    const sgdaFrame = Math.floor(simTimeMs / sgdaIntervalMs);

    if (force || baseFrame !== lastBaseFrame) {
      lastBaseFrame = baseFrame;
      positionDot(dotBase, laneBase, progressAt(baseFrame * baseIntervalMs));
    }

    if (force || sgdaFrame !== lastSgdaFrame) {
      lastSgdaFrame = sgdaFrame;
      positionDot(dotSgda, laneSgda, progressAt(sgdaFrame * sgdaIntervalMs));
    }
  }

  function tick(now: number): void {
    if (!playing || !inView || document.hidden) {
      rafId = 0;
      return;
    }
    const dt = Math.min(100, now - lastNow);
    lastNow = now;
    simTimeMs += dt;
    drawDiscrete(false);
    rafId = window.requestAnimationFrame(tick);
  }

  function start(): void {
    if (!playing || !inView || document.hidden || rafId) return;
    lastNow = performance.now();
    rafId = window.requestAnimationFrame(tick);
  }

  toggleBtn.addEventListener('click', () => {
    playing = !playing;
    setButtonState();
    if (playing) {
      start();
    } else if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  });

  resetBtn.addEventListener('click', () => {
    simTimeMs = 0;
    lastBaseFrame = -1;
    lastSgdaFrame = -1;
    drawDiscrete(true);
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) {
          drawDiscrete(true);
          start();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(laneBase);
  }

  window.addEventListener('resize', () => drawDiscrete(true), { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start();
  });

  setButtonState();
  drawDiscrete(true);
  start();
}

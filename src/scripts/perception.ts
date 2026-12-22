export type PerceptionMode = 'human' | 'detect' | 'depth';
export type ThemeMode = 'day' | 'night';

const MODE_KEY = 'perception-mode';
const THEME_KEY = 'perception-theme';
const INTRO_KEY = 'perception-intro-seen';
const LANG_KEY = 'perception-lang';
const SCAN_DURATION_MS = 480;
const SCAN_SWITCH_MS = 160;
const INTRO_DURATION_MS = 1050;

function isReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function getCurrentMode(): PerceptionMode {
  const attr = document.documentElement.getAttribute('data-mode');
  if (attr === 'detect' || attr === 'depth') return attr;
  return 'human';
}

export function getEffectiveTheme(): ThemeMode {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'day' || attr === 'night') return attr;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day';
}

function updateModeUI(mode: PerceptionMode): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-set-mode]');
  buttons.forEach((btn) => {
    const active = btn.dataset.setMode === mode;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  const modePrefix = document.body.dataset.modePrefix ?? 'MODE:';
  const announcePrefix = document.body.dataset.announcePrefix ?? 'View mode set to';

  const readout = document.getElementById('road-mode-readout');
  if (readout) {
    readout.textContent = `${modePrefix} ${mode.toUpperCase()}`;
  }

  const live = document.getElementById('mode-live');
  if (live) {
    live.textContent = `${announcePrefix} ${mode}`;
  }
}

function updateThemeUI(theme: ThemeMode): void {
  const dayLabel = document.body.dataset.labelDay ?? 'Day';
  const nightLabel = document.body.dataset.labelNight ?? 'Night';
  const ariaDay = document.body.dataset.ariaDay ?? 'Switch to day palette';
  const ariaNight = document.body.dataset.ariaNight ?? 'Switch to night palette';

  const label = document.querySelector<HTMLElement>('[data-theme-label]');
  if (label) {
    label.textContent = theme === 'night' ? dayLabel : nightLabel;
  }
  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    const nextAria = theme === 'night' ? ariaDay : ariaNight;
    toggle.setAttribute('aria-label', nextAria);
    toggle.setAttribute('title', nextAria);
  }
}

let scanTimer: number | undefined;
let switchTimer: number | undefined;

export function setPerceptionMode(nextMode: PerceptionMode, animate = true): void {
  const current = getCurrentMode();
  if (current === nextMode) {
    updateModeUI(nextMode);
    return;
  }

  const apply = () => {
    document.documentElement.setAttribute('data-mode', nextMode);
    try {
      localStorage.setItem(MODE_KEY, nextMode);
    } catch {
      // Ignore storage errors in restricted environments
    }
    updateModeUI(nextMode);
    window.dispatchEvent(new CustomEvent('perception:modechange', { detail: { mode: nextMode } }));
  };

  const wipe = document.getElementById('scan-wipe');
  if (!animate || isReducedMotion() || !wipe) {
    apply();
    return;
  }

  window.clearTimeout(scanTimer);
  window.clearTimeout(switchTimer);

  wipe.classList.remove('is-active');
  // Force reflow so rapid switches replay the scan beam cleanly
  void wipe.offsetWidth;
  wipe.classList.add('is-active');

  switchTimer = window.setTimeout(() => {
    apply();
  }, SCAN_SWITCH_MS);

  scanTimer = window.setTimeout(() => {
    wipe.classList.remove('is-active');
  }, SCAN_DURATION_MS + 40);
}

export function initPerceptionControls(): void {
  const initialMode = getCurrentMode();
  updateModeUI(initialMode);

  const initialTheme = getEffectiveTheme();
  updateThemeUI(initialTheme);

  const modeButtons = document.querySelectorAll<HTMLButtonElement>('[data-set-mode]');
  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.setMode as PerceptionMode | undefined;
      if (target === 'human' || target === 'detect' || target === 'depth') {
        setPerceptionMode(target, true);
      }
    });
  });

  const langLinks = document.querySelectorAll<HTMLAnchorElement>('[data-lang-choice]');
  langLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const choice = link.dataset.langChoice;
      if (choice) {
        try {
          localStorage.setItem(LANG_KEY, choice);
        } catch {
          // Ignore storage errors
        }
      }
    });
  });

  const themeToggle = document.getElementById('theme-toggle');
  themeToggle?.addEventListener('click', () => {
    const nextTheme: ThemeMode = getEffectiveTheme() === 'night' ? 'day' : 'night';
    document.documentElement.setAttribute('data-theme', nextTheme);
    try {
      localStorage.setItem(THEME_KEY, nextTheme);
    } catch {
      // Ignore storage errors
    }
    updateThemeUI(nextTheme);
    window.dispatchEvent(new CustomEvent('perception:themechange', { detail: { theme: nextTheme } }));
  });

  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable)
    ) {
      return;
    }

    if (event.key === '1') {
      setPerceptionMode('human', true);
    } else if (event.key === '2') {
      setPerceptionMode('detect', true);
    } else if (event.key === '3') {
      setPerceptionMode('depth', true);
    }
  });
}

export function initFirstVisitIntro(): void {
  const overlay = document.getElementById('intro-scan');
  const skipBtn = document.getElementById('intro-skip');
  if (!overlay || isReducedMotion()) return;

  try {
    if (localStorage.getItem(INTRO_KEY) === '1') return;
    localStorage.setItem(INTRO_KEY, '1');
  } catch {
    return;
  }

  let finished = false;
  let timerId = 0;

  const finish = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(timerId);
    overlay.classList.remove('is-running');
    overlay.setAttribute('aria-hidden', 'true');
  };

  overlay.setAttribute('aria-hidden', 'false');
  overlay.classList.add('is-running');

  skipBtn?.addEventListener('click', finish, { once: true });
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') finish();
    },
    { once: true }
  );

  timerId = window.setTimeout(finish, INTRO_DURATION_MS);
}

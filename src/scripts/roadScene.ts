import { getCurrentMode, getEffectiveTheme, type PerceptionMode } from './perception';

interface BoxOverlay {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  accent?: boolean;
  labelInsideBottom?: boolean;
}

interface Pedestrian {
  /** -1 = left curb, 1 = right curb */
  side: -1 | 1;
  /** Depth 0 (near) to 1 (horizon) */
  z: number;
  phase: number;
}

interface ChickenState {
  active: boolean;
  /** -1.2 to 1.2 across road width */
  laneX: number;
  dir: 1 | -1;
  z: number;
  nextSpawnAt: number;
}

function viridisColor(depth01: number): string {
  // depth01: 0 = near (warm yellow), 1 = far (deep violet)
  const t = Math.max(0, Math.min(1, depth01));
  const stops: [number, [number, number, number]][] = [
    [0.0, [247, 227, 89]],
    [0.25, [143, 216, 108]],
    [0.5, [56, 178, 141]],
    [0.75, [36, 102, 122]],
    [1.0, [62, 59, 122]],
  ];

  for (let i = 0; i < stops.length - 1; i++) {
    const [t0, c0] = stops[i];
    const [t1, c1] = stops[i + 1];
    if (t >= t0 && t <= t1) {
      const f = (t - t0) / (t1 - t0);
      const r = Math.round(c0[0] + (c1[0] - c0[0]) * f);
      const g = Math.round(c0[1] + (c1[1] - c0[1]) * f);
      const b = Math.round(c0[2] + (c1[2] - c0[2]) * f);
      return `rgb(${r}, ${g}, ${b})`;
    }
  }
  return 'rgb(62, 59, 122)';
}

export function initRoadScene(): void {
  const canvas = document.getElementById('hero-road-canvas') as HTMLCanvasElement | null;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedMotionQuery.matches;

  let width = 640;
  let height = 400;
  let dpr = 1;

  // Normalized pointer offset in [-1, 1]
  let targetPanX = 0;
  let targetPanY = 0;
  let panX = 0;
  let panY = 0;
  let pointerActive = false;
  let pointerCanvasX = width * 0.5;
  let pointerCanvasY = height * 0.55;
  let lastChickenBox: BoxOverlay | null = null;
  const cluckUrl = canvas.dataset.cluckUrl || 'https://cluck-rush.umutyildirim.workers.dev';

  let inView = true;
  let rafId = 0;
  let lastDraw = 0;
  let startTime = performance.now();

  const pedestrians: Pedestrian[] = [
    { side: -1, z: 0.27, phase: 0.2 },
    { side: 1, z: 0.58, phase: 2.1 },
    { side: -1, z: 0.74, phase: 4.0 },
  ];

  const chicken: ChickenState = {
    active: false,
    laneX: -1.15,
    dir: 1,
    z: 0.21,
    nextSpawnAt: 3500,
  };

  function resize(): void {
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    render(performance.now());
  }

  function project(laneOffset: number, z: number, vx: number, vy: number): { x: number; y: number; scale: number } {
    // Perspective factor: z=0 near bottom, z=1 at horizon
    const clampedZ = Math.max(0.02, Math.min(0.99, z));
    const scale = 1 - clampedZ * 0.86;
    const roadBottomHalf = width * 0.44;
    const y = vy + (height - vy) * Math.pow(scale, 1.35);
    const x = vx + laneOffset * roadBottomHalf * Math.pow(scale, 1.28);
    return { x, y, scale };
  }

  function drawBoundingBox(c: CanvasRenderingContext2D, box: BoxOverlay, isNight: boolean): void {
    const stroke = box.accent ? '#F2B705' : isNight ? '#E9E6DC' : '#F2B705';
    const tagBg = box.accent ? '#F2B705' : '#111315';
    const tagInk = box.accent ? '#111315' : '#F2B705';

    c.save();
    c.strokeStyle = stroke;
    c.lineWidth = 1.5;
    c.strokeRect(box.x, box.y, box.w, box.h);

    // Crisp corner ticks
    const tick = Math.min(8, box.w * 0.25, box.h * 0.25);
    c.lineWidth = 2.5;
    c.beginPath();
    // Top-left
    c.moveTo(box.x, box.y + tick);
    c.lineTo(box.x, box.y);
    c.lineTo(box.x + tick, box.y);
    // Top-right
    c.moveTo(box.x + box.w - tick, box.y);
    c.lineTo(box.x + box.w, box.y);
    c.lineTo(box.x + box.w, box.y + tick);
    // Bottom-left
    c.moveTo(box.x, box.y + box.h - tick);
    c.lineTo(box.x, box.y + box.h);
    c.lineTo(box.x + tick, box.y + box.h);
    // Bottom-right
    c.moveTo(box.x + box.w - tick, box.y + box.h);
    c.lineTo(box.x + box.w, box.y + box.h);
    c.lineTo(box.x + box.w, box.y + box.h - tick);
    c.stroke();

    // Label pill (class name only, no invented confidence scores)
    const fontSize = width < 380 ? 9.5 : 11;
    c.font = `600 ${fontSize}px "IBM Plex Mono", ui-monospace, monospace`;
    const textW = c.measureText(box.label).width;
    const padX = 5;
    const pillH = fontSize + 5;
    const pillY = box.labelInsideBottom
      ? Math.min(height - pillH - 2, box.y + box.h - pillH)
      : Math.max(2, box.y - pillH);

    c.fillStyle = tagBg;
    c.fillRect(box.x, pillY, textW + padX * 2, pillH);
    c.fillStyle = tagInk;
    c.textBaseline = 'middle';
    c.fillText(box.label, box.x + padX, pillY + pillH / 2 + 0.5);
    c.restore();
  }

  function drawPedestrian(
    c: CanvasRenderingContext2D,
    x: number,
    footY: number,
    scale: number,
    z: number,
    stride: number,
    mode: PerceptionMode,
    isNight: boolean
  ): BoxOverlay {
    const h = 76 * scale;
    const w = 24 * scale;
    const headR = 7.5 * scale;
    const bodyColor =
      mode === 'depth'
        ? viridisColor(z)
        : isNight
          ? '#E9E6DC'
          : '#1B1D1F';
    const accentColor = mode === 'depth' ? '#111315' : '#F2B705';

    c.save();
    c.fillStyle = bodyColor;
    c.strokeStyle = bodyColor;

    // Ground shadow
    if (mode !== 'depth') {
      c.fillStyle = 'rgba(0, 0, 0, 0.28)';
      c.fillRect(x - w * 0.55, footY - 2, w * 1.1, 4 * scale);
      c.fillStyle = bodyColor;
    }

    // Legs (subtle stride)
    const swing = reducedMotion ? 0 : Math.sin(stride) * 5 * scale;
    const legTopY = footY - h * 0.42;
    c.lineWidth = Math.max(2, 4.2 * scale);
    c.lineCap = 'square';
    c.beginPath();
    c.moveTo(x - 3 * scale, legTopY);
    c.lineTo(x - 4 * scale - swing, footY);
    c.moveTo(x + 3 * scale, legTopY);
    c.lineTo(x + 4 * scale + swing, footY);
    c.stroke();

    // Torso (architectural coat silhouette)
    const torsoTopY = footY - h * 0.78;
    c.fillRect(x - w * 0.36, torsoTopY, w * 0.72, h * 0.38);

    // Subtle reflective collar stripe
    c.fillStyle = accentColor;
    c.fillRect(x - w * 0.36, torsoTopY + h * 0.08, w * 0.72, Math.max(1.5, 2.5 * scale));

    // Head
    c.fillStyle = bodyColor;
    c.beginPath();
    c.arc(x, footY - h + headR, headR, 0, Math.PI * 2);
    c.fill();
    c.restore();

    const pad = 6 * scale;
    return {
      x: x - w * 0.65 - pad,
      y: footY - h - pad,
      w: w * 1.3 + pad * 2,
      h: h + pad * 2,
      label: 'pedestrian',
    };
  }

  function drawChicken(
    c: CanvasRenderingContext2D,
    x: number,
    footY: number,
    scale: number,
    dir: 1 | -1,
    z: number,
    elapsed: number,
    mode: PerceptionMode
  ): BoxOverlay {
    const hop = reducedMotion ? 0 : Math.abs(Math.sin(elapsed * 0.014)) * 4.5 * scale;
    const s = 26 * scale;
    const cy = footY - hop;

    c.save();
    c.translate(x, cy);
    c.scale(dir, 1);

    const bodyFill = mode === 'depth' ? viridisColor(z) : '#FAF9F5';
    const outline = '#111315';

    // Legs
    c.strokeStyle = mode === 'depth' ? '#111315' : '#F2B705';
    c.lineWidth = Math.max(1.5, 2 * scale);
    c.beginPath();
    c.moveTo(-s * 0.12, -s * 0.25);
    c.lineTo(-s * 0.16, 0);
    c.moveTo(s * 0.12, -s * 0.25);
    c.lineTo(s * 0.18, 0);
    c.stroke();

    // Boxy Cluck-Rush body
    c.fillStyle = bodyFill;
    c.strokeStyle = outline;
    c.lineWidth = 1.5;
    c.fillRect(-s * 0.45, -s * 0.72, s * 0.78, s * 0.5);
    c.strokeRect(-s * 0.45, -s * 0.72, s * 0.78, s * 0.5);

    // Tail feather
    c.fillRect(-s * 0.6, -s * 0.82, s * 0.2, s * 0.22);
    c.strokeRect(-s * 0.6, -s * 0.82, s * 0.2, s * 0.22);

    // Head
    c.fillRect(s * 0.14, -s * 1.08, s * 0.34, s * 0.42);
    c.strokeRect(s * 0.14, -s * 1.08, s * 0.34, s * 0.42);

    // Red comb
    c.fillStyle = mode === 'depth' ? '#111315' : '#D9381E';
    c.fillRect(s * 0.22, -s * 1.22, s * 0.18, s * 0.14);

    // Yellow beak
    c.fillStyle = mode === 'depth' ? '#111315' : '#F2B705';
    c.fillRect(s * 0.48, -s * 0.92, s * 0.18, s * 0.12);

    // Eye
    c.fillStyle = '#111315';
    c.fillRect(s * 0.34, -s * 0.98, Math.max(1.5, s * 0.08), Math.max(1.5, s * 0.08));

    c.restore();

    return {
      x: x - s * 0.72,
      y: cy - s * 1.32,
      w: s * 1.48,
      h: s * 1.38,
      label: 'chicken',
      accent: true,
    };
  }

  function render(now: number): void {
    if (!ctx) return;
    const mode = getCurrentMode();
    const isNight = getEffectiveTheme() === 'night';
    const elapsed = now - startTime;

    // Smooth camera pan
    panX += (targetPanX - panX) * (reducedMotion ? 1 : 0.1);
    panY += (targetPanY - panY) * (reducedMotion ? 1 : 0.1);

    const vx = width * 0.5 + panX * width * 0.11;
    const vy = height * 0.36 + panY * height * 0.045;

    ctx.clearRect(0, 0, width, height);

    // 1. Sky
    if (mode === 'depth') {
      ctx.fillStyle = viridisColor(1.0);
    } else {
      ctx.fillStyle = isNight ? '#14171B' : '#E5E1D5';
    }
    ctx.fillRect(0, 0, width, vy + 2);

    // Distant skyline blocks on horizon
    const skylineFill =
      mode === 'depth' ? viridisColor(0.92) : isNight ? '#1E2228' : '#CFCAC0';
    ctx.fillStyle = skylineFill;
    const buildings = [
      [0.04, 0.09, 28],
      [0.15, 0.07, 42],
      [0.24, 0.1, 22],
      [0.64, 0.08, 36],
      [0.75, 0.11, 48],
      [0.88, 0.08, 26],
    ];
    for (const [bx, bw, bh] of buildings) {
      const x = bx * width + panX * 14;
      ctx.fillRect(x, vy - bh, bw * width, bh + 2);
    }

    // 2. Ground & sidewalks
    if (mode === 'depth') {
      // Depth-banded ground strips from horizon to near
      const bands = 18;
      for (let i = 0; i < bands; i++) {
        const z0 = 1 - i / bands;
        const z1 = 1 - (i + 1) / bands;
        const p0 = project(0, z0, vx, vy);
        const p1 = project(0, z1, vx, vy);
        ctx.fillStyle = viridisColor((z0 + z1) * 0.5);
        ctx.fillRect(0, p0.y, width, p1.y - p0.y + 1.5);
      }
    } else {
      ctx.fillStyle = isNight ? '#1B1F24' : '#D5D0C3';
      ctx.fillRect(0, vy, width, height - vy);

      // Asphalt road polygon
      const leftNear = project(-1, 0.02, vx, vy);
      const rightNear = project(1, 0.02, vx, vy);
      const leftFar = project(-1, 0.98, vx, vy);
      const rightFar = project(1, 0.98, vx, vy);

      ctx.fillStyle = isNight ? '#0B0D0F' : '#24272B';
      ctx.beginPath();
      ctx.moveTo(leftNear.x, height);
      ctx.lineTo(leftFar.x, vy);
      ctx.lineTo(rightFar.x, vy);
      ctx.lineTo(rightNear.x, height);
      ctx.closePath();
      ctx.fill();

      // Road shoulder lines
      ctx.strokeStyle = isNight ? 'rgba(233,230,220,0.45)' : 'rgba(242,240,233,0.75)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(leftNear.x, height);
      ctx.lineTo(leftFar.x, vy);
      ctx.moveTo(rightNear.x, height);
      ctx.lineTo(rightFar.x, vy);
      ctx.stroke();
    }

    // 3. Center lane dashes (scrolls subtly toward viewer)
    const dashOffset = reducedMotion ? 0 : (elapsed * 0.00028) % 0.18;
    for (let z = 0.04 + dashOffset; z < 0.94; z += 0.18) {
      const zEnd = Math.min(0.96, z + 0.075);
      const pStart = project(0, z, vx, vy);
      const pEnd = project(0, zEnd, vx, vy);
      const halfW0 = 4.5 * pStart.scale;
      const halfW1 = 4.5 * pEnd.scale;

      ctx.fillStyle = mode === 'depth' ? 'rgba(17, 19, 21, 0.35)' : '#F2B705';
      ctx.beginPath();
      ctx.moveTo(pStart.x - halfW0, pStart.y);
      ctx.lineTo(pStart.x + halfW0, pStart.y);
      ctx.lineTo(pEnd.x + halfW1, pEnd.y);
      ctx.lineTo(pEnd.x - halfW1, pEnd.y);
      ctx.closePath();
      ctx.fill();
    }

    // 4. Right-side highway sign post (offset cleanly away from right pedestrian)
    const signBase = project(1.48, 0.30, vx, vy);
    const signH = 62 * signBase.scale;
    const signW = 30 * signBase.scale;
    ctx.fillStyle = mode === 'depth' ? viridisColor(0.30) : isNight ? '#A9A69E' : '#4A4E54';
    ctx.fillRect(signBase.x - 1.5, signBase.y - signH, 3, signH);
    ctx.fillStyle = mode === 'depth' ? viridisColor(0.30) : '#F2B705';
    ctx.strokeStyle = '#111315';
    ctx.lineWidth = 1.5;
    ctx.fillRect(signBase.x - signW / 2, signBase.y - signH - signW * 0.55, signW, signW * 0.58);
    ctx.strokeRect(signBase.x - signW / 2, signBase.y - signH - signW * 0.55, signW, signW * 0.58);

    const boxes: BoxOverlay[] = [];
    boxes.push({
      x: signBase.x - signW / 2 - 4,
      y: signBase.y - signH - signW * 0.55 - 4,
      w: signW + 8,
      h: signW * 0.58 + signH + 6,
      label: 'sign',
    });

    // 5. Pedestrians (back-to-front by z)
    const sortedPeds = [...pedestrians].sort((a, b) => b.z - a.z);
    for (const ped of sortedPeds) {
      const laneOffset = ped.side * 1.14;
      const pos = project(laneOffset, ped.z, vx, vy);
      const box = drawPedestrian(
        ctx,
        pos.x,
        pos.y,
        pos.scale,
        ped.z,
        elapsed * 0.004 + ped.phase,
        mode,
        isNight
      );
      boxes.push(box);
    }

    // 6. Cluck Rush chicken surprise (occasionally crosses the foreground road)
    if (!reducedMotion) {
      if (!chicken.active && elapsed >= chicken.nextSpawnAt) {
        chicken.active = true;
        chicken.dir = Math.random() > 0.5 ? 1 : -1;
        chicken.laneX = chicken.dir === 1 ? -1.25 : 1.25;
      }
      if (chicken.active) {
        chicken.laneX += chicken.dir * 0.0085;
        if ((chicken.dir === 1 && chicken.laneX > 1.3) || (chicken.dir === -1 && chicken.laneX < -1.3)) {
          chicken.active = false;
          chicken.nextSpawnAt = elapsed + 13000 + Math.random() * 7000;
        }
      }
    }

    if (chicken.active) {
      const cPos = project(chicken.laneX, chicken.z, vx, vy);
      const chickenBox = drawChicken(
        ctx,
        cPos.x,
        cPos.y,
        cPos.scale,
        chicken.dir,
        chicken.z,
        elapsed,
        mode
      );
      lastChickenBox = chickenBox;
      boxes.push(chickenBox);
    } else {
      lastChickenBox = null;
    }

    // 6b. Night driving headlight beam following pointer
    if (isNight && mode !== 'depth') {
      const aimX = pointerActive ? pointerCanvasX : width * 0.5;
      const aimY = pointerActive ? Math.max(vy + 8, pointerCanvasY) : height * 0.56;
      const originY = height + 6;
      const leftLampX = width * 0.36;
      const rightLampX = width * 0.64;

      ctx.save();
      const beamGrad = ctx.createRadialGradient(
        (leftLampX + rightLampX) * 0.5,
        originY,
        10,
        aimX,
        aimY,
        height * 0.72
      );
      beamGrad.addColorStop(0, 'rgba(242, 232, 175, 0.32)');
      beamGrad.addColorStop(0.55, 'rgba(242, 183, 5, 0.14)');
      beamGrad.addColorStop(1, 'rgba(242, 183, 5, 0)');

      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(leftLampX, originY);
      ctx.lineTo(aimX - width * 0.16, Math.max(vy - 6, aimY - 22));
      ctx.lineTo(aimX + width * 0.16, Math.max(vy - 6, aimY - 22));
      ctx.lineTo(rightLampX, originY);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 7. Detect mode bounding boxes
    if (mode === 'detect') {
      // Subtle road region bracket
      const roadLeft = project(-0.95, 0.14, vx, vy);
      const roadRight = project(0.95, 0.14, vx, vy);
      const roadTop = project(0, 0.88, vx, vy);
      boxes.unshift({
        x: Math.max(8, roadLeft.x),
        y: roadTop.y,
        w: Math.min(width - 16, roadRight.x - roadLeft.x),
        h: Math.max(40, height - roadTop.y - 10),
        label: 'road',
        labelInsideBottom: true,
      });

      for (const box of boxes) {
        drawBoundingBox(ctx, box, isNight);
      }
    }

    // 8. Depth mode subtle scale readout inside canvas
    if (mode === 'depth') {
      ctx.fillStyle = 'rgba(17, 19, 21, 0.82)';
      ctx.fillRect(10, 10, 152, 22);
      ctx.fillStyle = '#F7E359';
      ctx.font = '600 11px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textBaseline = 'middle';
      ctx.fillText('DEPTH MAP · METAPHOR', 17, 21.5);
    }
  }

  function tick(now: number): void {
    if (!inView || document.hidden || reducedMotion) {
      rafId = 0;
      return;
    }
    if (now - lastDraw >= 33) {
      lastDraw = now;
      render(now);
    }
    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop(): void {
    if (reducedMotion || !inView || document.hidden || rafId) return;
    rafId = window.requestAnimationFrame(tick);
  }

  // Pointer parallax, night headlight aim, and chicken hit-testing
  function isPointInChicken(cx: number, cy: number): boolean {
    if (!lastChickenBox) return false;
    const pad = 10;
    return (
      cx >= lastChickenBox.x - pad &&
      cx <= lastChickenBox.x + lastChickenBox.w + pad &&
      cy >= lastChickenBox.y - pad &&
      cy <= lastChickenBox.y + lastChickenBox.h + pad
    );
  }

  const stage = canvas.closest('.road-stage') ?? canvas;
  stage.addEventListener('pointermove', (event) => {
    const e = event as PointerEvent;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    pointerActive = true;
    pointerCanvasX = e.clientX - rect.left;
    pointerCanvasY = e.clientY - rect.top;
    const nx = (pointerCanvasX / rect.width) * 2 - 1;
    const ny = (pointerCanvasY / rect.height) * 2 - 1;
    targetPanX = Math.max(-1, Math.min(1, nx));
    targetPanY = Math.max(-1, Math.min(1, ny));
    canvas.style.cursor = isPointInChicken(pointerCanvasX, pointerCanvasY) ? 'pointer' : 'default';
    if (reducedMotion) {
      render(performance.now());
    } else {
      startLoop();
    }
  });

  stage.addEventListener('pointerleave', () => {
    pointerActive = false;
    targetPanX = 0;
    targetPanY = 0;
    canvas.style.cursor = 'default';
    if (reducedMotion) {
      render(performance.now());
    }
  });

  canvas.addEventListener('click', (event) => {
    const rect = canvas.getBoundingClientRect();
    const cx = event.clientX - rect.left;
    const cy = event.clientY - rect.top;
    if (isPointInChicken(cx, cy)) {
      window.open(cluckUrl, '_blank', 'noopener,noreferrer');
    }
  });

  // React to mode/theme/motion changes
  window.addEventListener('perception:modechange', () => render(performance.now()));
  window.addEventListener('perception:themechange', () => render(performance.now()));
  reducedMotionQuery.addEventListener('change', (e) => {
    reducedMotion = e.matches;
    if (reducedMotion && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    render(performance.now());
    startLoop();
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) startLoop();
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) {
          render(performance.now());
          startLoop();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
  }

  window.addEventListener('resize', resize, { passive: true });
  window.requestAnimationFrame(() => {
    resize();
    window.setTimeout(startLoop, 1800);
  });
}

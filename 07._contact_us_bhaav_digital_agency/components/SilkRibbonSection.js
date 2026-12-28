/**
 * Bhaav Digital Agency — Contact Us Silk Ribbon Section
 * Faithful vanilla JS port of SilkRibbonCanvas adapted to Bhaav's Cobalt-brand palette.
 * Features zero-allocation Float32Array geometry, capped DPR, ResizeObserver,
 * scoped section pointer tracking, IntersectionObserver + visibility pause,
 * and prefers-reduced-motion static graceful fallback.
 */

const SEGMENTS = 200;
const POINT_COUNT = SEGMENTS + 1;
const INV_SEGMENTS = 1 / SEGMENTS;
const TWO_PI = Math.PI * 2;
const MAX_4K_PIXELS = 3840 * 2160;
const SPEED = 1.0;

// Cobalt palette adapted to Bhaav Digital Agency brand (#080B63, #0047B8, #087FE5, #00B8E6, #FFFFFF)
const BHAAV_COBALT_RIBBONS = [
  ['#080B63', '#0047B8', '#8AC6FB'],
  ['#071C54', '#087FE5', '#7CE3FC'],
  ['#0B216E', '#005AE0', '#B3DCFF'],
  ['#08295C', '#008FC7', '#6FE0FA'],
];

function initSilkRibbonSection() {
  const section = document.getElementById('contact-silk-ribbon');
  if (!section || section.dataset.silkInit === '1') return;
  const canvas = section.querySelector('.bhaav-silk-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  section.dataset.silkInit = '1';

  // Pre-allocated typed buffers for zero per-frame garbage collection
  const topX = new Float32Array(POINT_COUNT);
  const topY = new Float32Array(POINT_COUNT);
  const sheenY = new Float32Array(POINT_COUNT);
  const botX = new Float32Array(POINT_COUNT);
  const botY = new Float32Array(POINT_COUNT);

  const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mqCoarse = window.matchMedia('(hover: none), (pointer: coarse)');

  let width = 0;
  let height = 0;
  let rafId = 0;
  let elapsed = 1.6;
  let lastTime = performance.now();
  let inViewport = false;
  let pageVisible = document.visibilityState !== 'hidden';
  let reduceMotion = mqReduce.matches;
  let destroyed = false;

  function traceCurve(xArr, yArr) {
    ctx.moveTo(xArr[0], yArr[0]);
    for (let i = 1; i < POINT_COUNT; i++) {
      const px = xArr[i - 1];
      const py = yArr[i - 1];
      ctx.quadraticCurveTo(px, py, (px + xArr[i]) * 0.5, (py + yArr[i]) * 0.5);
    }
    ctx.lineTo(xArr[SEGMENTS], yArr[SEGMENTS]);
  }

  function drawRibbon(w, h, t, index, total, colors, px, py) {
    const phaseOffset = index * 0.68;
    const paceMultiplier = 0.92 + (index % 3) * 0.14;
    const verticalSpread = (index - (total - 1) / 2) * (h * 0.052);
    const baseY = h * 0.52 + verticalSpread;
    const pointerLift = (py - 0.5) * h * 0.28;
    const pointerShift = (px - 0.5) * 1.35;
    const baseThickness = Math.max(20, Math.min(w, h) * 0.095);
    const spanX = w * 1.12;
    const startX = -w * 0.06;

    let minY = Infinity;
    let maxY = -Infinity;

    for (let i = 0; i < POINT_COUNT; i++) {
      const u = i * INV_SEGMENTS;
      const x = startX + u * spanX;

      const waveA =
        Math.sin(u * TWO_PI * 1.05 - t * 1.15 * paceMultiplier + phaseOffset + pointerShift) *
        (h * 0.135);
      const waveB =
        Math.cos(u * TWO_PI * 0.68 + t * 0.78 - phaseOffset * 0.72) *
        (h * 0.09);
      const waveC =
        Math.sin(u * TWO_PI * 1.5 - t * 1.4 + index * 0.95) * (h * 0.022);

      const dist = u - px;
      const pull = Math.exp(-dist * dist * 7.0) * pointerLift;
      const y = baseY + waveA + waveB + waveC + pull;

      const thicknessWave =
        0.62 + 0.38 * Math.sin(u * TWO_PI * 1.15 - t * 1.2 + phaseOffset * 1.15);
      const halfThick = baseThickness * thicknessWave;

      const tY = y - halfThick;
      const bY = y + halfThick;
      if (tY < minY) minY = tY;
      if (bY > maxY) maxY = bY;

      topX[i] = x;
      topY[i] = tY;
      sheenY[i] = y - halfThick * 0.42;
      botX[i] = x;
      botY[i] = bY;
    }

    // 1. Sculpted silk ribbon body
    ctx.beginPath();
    traceCurve(topX, topY);
    ctx.lineTo(botX[SEGMENTS], botY[SEGMENTS]);
    for (let i = SEGMENTS - 1; i >= 0; i--) {
      const nx = botX[i + 1];
      const ny = botY[i + 1];
      ctx.quadraticCurveTo(nx, ny, (nx + botX[i]) * 0.5, (ny + botY[i]) * 0.5);
    }
    ctx.lineTo(botX[0], botY[0]);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, baseY - h * 0.24, w, baseY + h * 0.24);
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(0.24, colors[1]);
    grad.addColorStop(0.5, colors[2]);
    grad.addColorStop(0.76, colors[1]);
    grad.addColorStop(1, colors[0]);

    ctx.globalAlpha = 0.96;
    ctx.fillStyle = grad;
    ctx.fill();

    // 2. Clipped 3D satin & shadow pass
    ctx.save();
    ctx.clip();

    const depthGrad = ctx.createLinearGradient(0, minY, 0, maxY);
    depthGrad.addColorStop(0, 'rgba(255, 255, 255, 0.26)');
    depthGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0)');
    depthGrad.addColorStop(0.78, 'rgba(8, 11, 99, 0.14)');
    depthGrad.addColorStop(1, 'rgba(8, 11, 99, 0.3)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = depthGrad;
    ctx.fillRect(0, minY - 2, w, maxY - minY + 4);

    // Velvety lower contour shadow
    ctx.beginPath();
    traceCurve(botX, botY);
    ctx.strokeStyle = 'rgba(8, 11, 99, 0.16)';
    ctx.lineWidth = baseThickness * 0.96;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(8, 11, 99, 0.24)';
    ctx.lineWidth = baseThickness * 0.46;
    ctx.stroke();

    // Soft upper satin light band
    ctx.beginPath();
    traceCurve(topX, topY);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = baseThickness * 0.36;
    ctx.stroke();

    ctx.restore();

    // 3. Delicate inner silk sheen thread
    ctx.beginPath();
    traceCurve(topX, sheenY);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
    ctx.lineWidth = Math.max(1, Math.min(w, h) * 0.002);
    ctx.globalAlpha = 1;
    ctx.stroke();

    // 4. Deep underside contour edge for layered separation
    ctx.beginPath();
    traceCurve(botX, botY);
    ctx.strokeStyle = 'rgba(8, 11, 99, 0.26)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // 5. Crisp 1.5px specular highlight along upper crest
    ctx.beginPath();
    traceCurve(topX, topY);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  function drawFrame() {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#F4F8FC';
    ctx.fillRect(0, 0, width, height);

    const total = BHAAV_COBALT_RIBBONS.length;
    for (let i = 0; i < total; i++) {
      drawRibbon(
        width,
        height,
        elapsed,
        i,
        total,
        BHAAV_COBALT_RIBBONS[i],
        pointer.x,
        pointer.y,
      );
    }
  }

  function updateSize() {
    const newW = Math.max(1, section.clientWidth || window.innerWidth);
    const newH = Math.max(1, section.clientHeight || 360);
    if (newW === width && newH === height && canvas.width > 0) return;

    width = newW;
    height = newH;

    const rawDpr = window.devicePixelRatio || 1;
    const isNarrow = width < 768;
    const dprCap = isNarrow ? 1.5 : 2;
    const targetDpr = Math.min(rawDpr, dprCap);
    const pixelBudgetDpr = Math.sqrt(MAX_4K_PIXELS / (width * height));
    const dpr = Math.max(1, Math.min(targetDpr, pixelBudgetDpr));

    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    drawFrame();
  }

  function tick(now) {
    if (destroyed || reduceMotion || !inViewport || !pageVisible) {
      rafId = 0;
      return;
    }

    const dt = (now - lastTime) / 1000;
    lastTime = now;
    const frameScale = dt > 0 ? Math.min(dt * 60, 2.5) : 1;

    elapsed += 0.015 * SPEED * frameScale;

    const lerpAlpha = Math.min(0.065 * frameScale, 0.25);
    pointer.x += (pointer.tx - pointer.x) * lerpAlpha;
    pointer.y += (pointer.ty - pointer.y) * lerpAlpha;

    drawFrame();
    rafId = requestAnimationFrame(tick);
  }

  function syncPlayback() {
    const shouldRun = !destroyed && !reduceMotion && inViewport && pageVisible;
    if (shouldRun && !rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    } else if (!shouldRun && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
      if (reduceMotion) {
        pointer.x = 0.5;
        pointer.y = 0.5;
        drawFrame();
      }
    }
  }

  // Scoped pointer interaction inside #contact-silk-ribbon (desktop hover devices only)
  function onSectionPointerMove(e) {
    if (reduceMotion || mqCoarse.matches) return;
    const rect = section.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    pointer.ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  }

  function onSectionPointerLeave() {
    pointer.tx = 0.5;
    pointer.ty = 0.5;
  }

  function onVisibilityChange() {
    pageVisible = document.visibilityState !== 'hidden';
    syncPlayback();
  }

  function onReduceMotionChange(ev) {
    reduceMotion = !!ev.matches;
    syncPlayback();
  }

  updateSize();

  let resizeObserver = null;
  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(section);
  }
  window.addEventListener('resize', updateSize, { passive: true });

  let intersectionObserver = null;
  if ('IntersectionObserver' in window) {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        inViewport = entries.some((entry) => entry.isIntersecting);
        syncPlayback();
      },
      { rootMargin: '160px 0px' },
    );
    intersectionObserver.observe(section);
  } else {
    inViewport = true;
    syncPlayback();
  }

  if (!mqCoarse.matches) {
    section.addEventListener('pointermove', onSectionPointerMove, { passive: true });
    section.addEventListener('pointerleave', onSectionPointerLeave, { passive: true });
  }
  document.addEventListener('visibilitychange', onVisibilityChange);

  if (mqReduce.addEventListener) mqReduce.addEventListener('change', onReduceMotionChange);
  else if (mqReduce.addListener) mqReduce.addListener(onReduceMotionChange);

  function pauseForCache() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function resumeFromCache(ev) {
    if (ev && ev.persisted) {
      pageVisible = document.visibilityState !== 'hidden';
      updateSize();
      syncPlayback();
    }
  }

  window.addEventListener('pagehide', pauseForCache);
  window.addEventListener('pageshow', resumeFromCache);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSilkRibbonSection, { once: true });
} else {
  initSilkRibbonSection();
}

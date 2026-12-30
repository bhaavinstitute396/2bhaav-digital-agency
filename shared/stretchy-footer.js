/**
 * Bhaav Digital Agency — Shared StretchyFooter Overscroll Engine
 * Recreates the @21st.dev rubber-band aurora stretch with damped spring physics in pure vanilla JS.
 * - Activates ONLY when scrolling beyond the document bottom boundary
 * - Runs requestAnimationFrame strictly while spring is active, then idles cleanly
 * - Strictly excludes Contact Us (07._contact_us_bhaav_digital_agency) and prefers-reduced-motion
 */

const BHAAV_AURORA_STOPS = [
  '#080B63',
  '#1C2566',
  '#0047B8',
  '#2F74DC',
  '#087FE5',
  '#00B8E6',
  '#8DB6E6',
  '#F4F8FC',
];

function isExcludedRoute() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return true;
  if (window.location && /07\._contact_us/i.test(window.location.pathname)) return true;
  if (document.body && document.body.hasAttribute('data-no-stretchy-footer')) return true;
  return false;
}

function isReducedMotion() {
  return !!(
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function isOverlayBlocking() {
  const mm = document.getElementById('mobile-menu');
  if (mm && !mm.hasAttribute('hidden') && !mm.classList.contains('hidden')) return true;
  const lb = document.getElementById('portfolio-lightbox');
  if (lb && !lb.hasAttribute('hidden') && !lb.classList.contains('hidden')) return true;
  return !!document.querySelector('[aria-modal="true"]:not([hidden])');
}

function findScrollableAncestor(target, deltaY) {
  let node = target;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.nodeType === 1) {
      const style = window.getComputedStyle(node);
      const oy = style.overflowY;
      if ((oy === 'auto' || oy === 'scroll') && node.scrollHeight > node.clientHeight + 2) {
        const atTop = node.scrollTop <= 1;
        const atBottom = Math.ceil(node.scrollTop + node.clientHeight) >= node.scrollHeight - 1;
        if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) {
          return true;
        }
      }
    }
    node = node.parentElement;
  }
  return false;
}

export function createStretchyFooter(options = {}) {
  if (isExcludedRoute() || isReducedMotion()) return null;
  if (window.__bhaavStretchyFooterInstance) return window.__bhaavStretchyFooterInstance;

  const isSmallViewport = () => window.innerWidth < 768;
  const getMaxStretch = () => options.maxStretch || (isSmallViewport() ? 132 : 176);
  const maxStretch = getMaxStretch();
  const numCols = options.columns || (isSmallViewport() ? 9 : 13);
  const stiffness = options.stiffness || 0.14;
  const damping = options.damping || 0.74;

  // Save previous overscroll style so destroy() restores exact baseline
  const htmlEl = document.documentElement;
  const prevOverscrollY = htmlEl.style.overscrollBehaviorY;
  htmlEl.style.overscrollBehaviorY = 'contain';

  // Identify existing content blocks to lift subtly without breaking sticky header or double-lifting card footers
  const liftTargets = Array.from(
    document.querySelectorAll('main, footer[data-fgf-footer="true"], body > div > footer, body > footer')
  ).filter((el, idx, arr) => arr.indexOf(el) === idx && (el.tagName === 'MAIN' || !el.closest('main')));

  // Create isolated overlay layer + canvas (zero impact at rest: height 0, opacity 0)
  const layer = document.createElement('div');
  layer.className = 'bsf-layer';
  layer.setAttribute('aria-hidden', 'true');
  layer.setAttribute('data-stretchy-footer', 'active');

  const canvas = document.createElement('canvas');
  canvas.className = 'bsf-canvas';
  layer.appendChild(canvas);

  const sheen = document.createElement('div');
  sheen.className = 'bsf-sheen';
  layer.appendChild(sheen);

  document.body.appendChild(layer);
  const ctx = canvas.getContext('2d', { alpha: true });

  // Per-column spring state (center columns lead & stretch taller)
  const colHeights = new Float32Array(numCols);
  const colVelocities = new Float32Array(numCols);
  const colStiffness = new Float32Array(numCols);
  const colArch = new Float32Array(numCols);

  for (let i = 0; i < numCols; i++) {
    const norm = numCols > 1 ? i / (numCols - 1) - 0.5 : 0; // -0.5 .. +0.5
    const dist = Math.abs(norm) * 2; // 0 (center) .. 1 (edges)
    // Center columns stretch ~2.2x taller than outer edge columns
    colArch[i] = 1 - 0.56 * (dist * dist);
    colStiffness[i] = stiffness * (1.06 - 0.18 * dist);
  }

  let canvasW = 0;
  let canvasH = 0;
  let dpr = 1;
  let rawPull = 0;
  let rafId = 0;
  let releaseTimer = 0;
  let isTouching = false;
  let lastTouchY = 0;
  let activeLiftCss = false;
  let destroyed = false;

  function resizeCanvas() {
    if (destroyed) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvasW = Math.max(window.innerWidth || 320, 320);
    canvasH = maxStretch + 64;
    canvas.width = Math.round(canvasW * dpr);
    canvas.height = Math.round(canvasH * dpr);
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();

  let resizeObs = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObs = new ResizeObserver(() => resizeCanvas());
    resizeObs.observe(htmlEl);
  } else {
    window.addEventListener('resize', resizeCanvas, { passive: true });
  }

  function isAtBottom() {
    const scrollBottom = Math.ceil((window.scrollY || window.pageYOffset || 0) + window.innerHeight);
    return scrollBottom >= document.documentElement.scrollHeight - 4;
  }

  function rubberBandPull(raw) {
    if (raw <= 0) return 0;
    const cap = isSmallViewport() ? 132 : maxStretch;
    return cap * (1 - Math.exp(-raw / (cap * 1.05)));
  }

  function setLift(px) {
    if (px <= 0.15) {
      if (activeLiftCss) {
        for (let i = 0; i < liftTargets.length; i++) {
          liftTargets[i].style.transform = '';
          liftTargets[i].classList.remove('bsf-lift-target');
        }
        activeLiftCss = false;
      }
      layer.style.height = '0px';
      layer.style.opacity = '0';
      return;
    }

    if (!activeLiftCss) {
      for (let i = 0; i < liftTargets.length; i++) {
        liftTargets[i].classList.add('bsf-lift-target');
      }
      activeLiftCss = true;
    }

    const liftY = px * 0.52;
    for (let i = 0; i < liftTargets.length; i++) {
      liftTargets[i].style.transform = `translate3d(0, -${liftY.toFixed(2)}px, 0)`;
    }
    const visibleH = Math.ceil(px + 28);
    layer.style.height = `${visibleH}px`;
    layer.style.opacity = `${Math.min(1, px / 22).toFixed(3)}`;
  }

  function drawAurora() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvasW, canvasH);

    const colW = canvasW / numCols;
    const padX = colW * 0.14;

    for (let i = 0; i < numCols; i++) {
      const h = colHeights[i];
      if (h <= 0.4) continue;

      const x = i * colW - padX * 0.5;
      const w = colW + padX;
      const topY = canvasH - h;

      const grad = ctx.createLinearGradient(0, canvasH, 0, topY);
      grad.addColorStop(0.0, BHAAV_AURORA_STOPS[0]); // #080B63 deep base
      grad.addColorStop(0.18, BHAAV_AURORA_STOPS[1]); // #1C2566
      grad.addColorStop(0.38, BHAAV_AURORA_STOPS[2]); // #0047B8
      grad.addColorStop(0.56, BHAAV_AURORA_STOPS[3]); // #2F74DC
      grad.addColorStop(0.72, BHAAV_AURORA_STOPS[4]); // #087FE5
      grad.addColorStop(0.84, BHAAV_AURORA_STOPS[5]); // #00B8E6
      grad.addColorStop(0.93, BHAAV_AURORA_STOPS[6]); // #8DB6E6
      grad.addColorStop(1.0, 'rgba(244, 248, 252, 0)'); // #F4F8FC faded tip

      ctx.globalAlpha = Math.min(0.9, 0.42 + (h / maxStretch) * 0.52);
      ctx.fillStyle = grad;

      // Arched rounded cap at top of each aurora pillar
      const r = Math.min(w * 0.5, h * 0.45);
      ctx.beginPath();
      ctx.moveTo(x, canvasH);
      ctx.lineTo(x, topY + r);
      ctx.quadraticCurveTo(x + w * 0.5, topY - r * 0.25, x + w, topY + r);
      ctx.lineTo(x + w, canvasH);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function step() {
    if (destroyed) return;
    rafId = 0;

    const targetPull = rubberBandPull(rawPull);
    let maxH = 0;
    let maxV = 0;

    for (let i = 0; i < numCols; i++) {
      // Subtle neighbor coupling yields smooth organic wave propagation on release
      const leftH = i > 0 ? colHeights[i - 1] : colHeights[i];
      const rightH = i < numCols - 1 ? colHeights[i + 1] : colHeights[i];
      const neighborAvg = (leftH + rightH) * 0.5;
      const targetH = targetPull * colArch[i] * 0.86 + neighborAvg * 0.14;

      const force = (targetH - colHeights[i]) * colStiffness[i];
      colVelocities[i] = (colVelocities[i] + force) * damping;
      colHeights[i] += colVelocities[i];

      if (colHeights[i] < 0) {
        colHeights[i] = 0;
        colVelocities[i] *= -0.22; // gentle damped bottom settle
      }

      if (colHeights[i] > maxH) maxH = colHeights[i];
      const absV = Math.abs(colVelocities[i]);
      if (absV > maxV) maxV = absV;
    }

    // Center column peak drives overall bottom page lift smoothly
    const centerIdx = Math.floor(numCols / 2);
    const visualLift = Math.max(colHeights[centerIdx], maxH * 0.85);
    setLift(visualLift);
    drawAurora();

    // Stop loop cleanly once spring settles & rawPull === 0
    if (rawPull <= 0 && maxH < 0.35 && maxV < 0.08) {
      for (let i = 0; i < numCols; i++) {
        colHeights[i] = 0;
        colVelocities[i] = 0;
      }
      setLift(0);
      if (ctx) ctx.clearRect(0, 0, canvasW, canvasH);
      return;
    }

    rafId = requestAnimationFrame(step);
  }

  function kickAnimation() {
    if (!rafId && !destroyed) {
      rafId = requestAnimationFrame(step);
    }
  }

  function scheduleRelease(delay = 115) {
    if (releaseTimer) clearTimeout(releaseTimer);
    releaseTimer = setTimeout(() => {
      rawPull = 0;
      kickAnimation();
    }, delay);
  }

  function onWheel(ev) {
    if (destroyed) return;
    if (ev.ctrlKey || ev.metaKey) return;
    if (isOverlayBlocking() || findScrollableAncestor(ev.target, ev.deltaY)) return;

    if (ev.deltaY > 0 && isAtBottom()) {
      ev.preventDefault();
      rawPull = Math.min(rawPull + ev.deltaY * 0.65, maxStretch * 2.8);
      kickAnimation();
      scheduleRelease(120);
      return;
    }

    if (ev.deltaY < 0 && rawPull > 0) {
      ev.preventDefault();
      rawPull = Math.max(0, rawPull + ev.deltaY * 0.9);
      kickAnimation();
      if (rawPull === 0) scheduleRelease(20);
      else scheduleRelease(90);
    }
  }

  function onTouchStart(ev) {
    if (destroyed || ev.touches.length !== 1) return;
    isTouching = true;
    lastTouchY = ev.touches[0].clientY;
    if (releaseTimer) {
      clearTimeout(releaseTimer);
      releaseTimer = 0;
    }
  }

  function onTouchMove(ev) {
    if (destroyed || !isTouching || ev.touches.length !== 1) return;
    const currentY = ev.touches[0].clientY;
    const dy = lastTouchY - currentY; // positive when dragging up (scrolling down)
    lastTouchY = currentY;

    if (isOverlayBlocking() || findScrollableAncestor(ev.target, dy)) return;

    if (dy > 0 && isAtBottom()) {
      if (ev.cancelable) ev.preventDefault();
      rawPull = Math.min(rawPull + dy * 1.15, maxStretch * 2.8);
      kickAnimation();
      return;
    }

    if (dy < 0 && rawPull > 0) {
      if (ev.cancelable) ev.preventDefault();
      rawPull = Math.max(0, rawPull + dy * 1.15);
      kickAnimation();
    }
  }

  function onTouchEnd() {
    if (!isTouching) return;
    isTouching = false;
    if (rawPull > 0) {
      rawPull = 0;
      kickAnimation();
    }
  }

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('touchcancel', onTouchEnd, { passive: true });

  // Programmatic helper strictly for deterministic QA verification
  function _simulatePull(px = 140, holdMs = 0) {
    rawPull = Math.max(0, Number(px) || 0);
    kickAnimation();
    if (holdMs >= 0) scheduleRelease(holdMs || 140);
  }

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    if (rafId) cancelAnimationFrame(rafId);
    if (releaseTimer) clearTimeout(releaseTimer);
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('touchend', onTouchEnd);
    window.removeEventListener('touchcancel', onTouchEnd);
    window.removeEventListener('resize', resizeCanvas);
    if (resizeObs) resizeObs.disconnect();
    setLift(0);
    htmlEl.style.overscrollBehaviorY = prevOverscrollY;
    layer.remove();
    if (window.__bhaavStretchyFooterInstance === api) {
      delete window.__bhaavStretchyFooterInstance;
    }
  }

  const api = { destroy, _simulatePull, getPull: () => rawPull, getHeights: () => Array.from(colHeights) };
  window.__bhaavStretchyFooterInstance = api;
  window.addEventListener('pagehide', destroy, { once: true });
  return api;
}

function scheduleStretchyFooter() {
  if (isExcludedRoute() || isReducedMotion()) return;
  let armed = false;
  const arm = () => {
    if (armed) return;
    armed = true;
    window.removeEventListener('scroll', arm);
    window.removeEventListener('wheel', arm);
    window.removeEventListener('touchstart', arm);
    createStretchyFooter();
  };
  window.addEventListener('scroll', arm, { once: true, passive: true });
  window.addEventListener('wheel', arm, { once: true, passive: true });
  window.addEventListener('touchstart', arm, { once: true, passive: true });
  const deferredInit = () => {
    if (armed) return;
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(arm, { timeout: 2200 });
    } else {
      window.setTimeout(arm, 1500);
    }
  };
  if (document.readyState === 'complete') {
    deferredInit();
  } else {
    window.addEventListener('load', deferredInit, { once: true });
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleStretchyFooter, { once: true });
  } else {
    scheduleStretchyFooter();
  }
}

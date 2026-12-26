/**
 * FuzzyGazeFooterBg.js
 * Shared ES module for @kedhareswer/fuzzy-gaze-footer eye-tracking, idle-wandering,
 * and blinking across the site footer ([data-fgf-footer]) and Contact page ([data-fgf-surface]).
 */

const DEFAULT_EYES = [
  { x: 0.4349, y: 0.5107, r: 0.0456 },
  { x: 0.5641, y: 0.5107, r: 0.0456 },
];

const GAZE = {
  reach: (52 * Math.PI) / 180,
  travel: 0.86,
  falloff: 1.4,
  pupil: 0.47,
  lift: 0.1,
  lid: 0.47,
  lidOpen: 0.09,
  lidDroop: 0.01,
  ease: 0.11,
};

function ease(t) {
  return t * t * (3 - 2 * t);
}

function gazeFor(dx, dy, d) {
  const dist = Math.hypot(dx, dy);
  if (dist < 0.001 || d <= 0) return { x: 0, y: 0 };
  const m = 1 - Math.exp(-dist / (GAZE.falloff * d));
  return { x: (dx / dist) * m, y: (dy / dist) * m };
}

function pupilPose(gx, gy) {
  const length = Math.hypot(gx, gy);
  const full = (GAZE.travel * 50) / GAZE.pupil;
  const reach = length < 0.0001 ? 0 : (full * Math.sin(Math.min(1, length) * GAZE.reach)) / length;
  const x = gx * reach;
  const y = gy * reach * (gy < 0 ? GAZE.lift : 1);
  const turned = Math.min(1, Math.hypot(x, y) / full);
  return { x, y, angle: Math.atan2(y, x), squash: Math.sqrt(1 - turned * turned) };
}

function lidFor(gy, blink) {
  const open = GAZE.lid - Math.min(1, Math.max(-1, gy)) * (gy > 0 ? GAZE.lidOpen : GAZE.lidDroop);
  return open + (1.04 - open) * Math.min(1, Math.max(0, blink));
}

function blinkAt(t) {
  if (t <= 0 || t >= 270) return 0;
  if (t < 80) return ease(t / 80);
  if (t < 120) return 1;
  return 1 - ease((t - 120) / 150);
}

const sharedPointer = { x: 0, y: 0, at: -1e9 };
const wakeCallbacks = new Set();
const cleanupCallbacks = new Set();
let globalListenersAttached = false;

function onGlobalPointer(e) {
  sharedPointer.x = e.clientX;
  sharedPointer.y = e.clientY;
  sharedPointer.at = performance.now();
}

function onGlobalWake() {
  wakeCallbacks.forEach((fn) => fn());
}

function onPageHide() {
  cleanupCallbacks.forEach((fn) => fn());
  cleanupCallbacks.clear();
  wakeCallbacks.clear();
  if (globalListenersAttached) {
    window.removeEventListener('pointermove', onGlobalPointer);
    window.removeEventListener('pointerdown', onGlobalPointer);
    document.removeEventListener('visibilitychange', onGlobalWake);
    window.removeEventListener('pagehide', onPageHide);
    globalListenersAttached = false;
  }
}

function ensureGlobalListeners() {
  if (globalListenersAttached) return;
  globalListenersAttached = true;
  window.addEventListener('pointermove', onGlobalPointer, { passive: true });
  window.addEventListener('pointerdown', onGlobalPointer, { passive: true });
  document.addEventListener('visibilitychange', onGlobalWake);
  window.addEventListener('pagehide', onPageHide);
}

function mountGazeSurface(root) {
  if (!root || root.dataset.fgfMounted === '1') return;
  const art = root.querySelector('[data-fgf-art]');
  const img = art ? art.querySelector('.fgf-img') : null;
  if (!art || !img) return;
  root.dataset.fgfMounted = '1';

  const markReady = () => {
    if (art.hasAttribute('data-ready')) return;
    art.setAttribute('data-ready', '');
    startLoop();
  };

  let started = false;
  function startLoop() {
    if (started) return;
    started = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const eyeEls = Array.from(art.querySelectorAll('.fgf-eye'));
    const pupils = eyeEls.map((el) => el.querySelector('.fgf-pupil'));
    if (!eyeEls.length || pupils.some((p) => !p)) return;

    ensureGlobalListeners();

    const look = eyeEls.map(() => ({ x: 0, y: 0.12 }));
    let wander = { x: 0, y: 0, until: 0 };
    let blinkStart = performance.now() + 1400 + Math.random() * 2200;
    let onScreen = false;
    let raf = 0;
    let last = performance.now();

    const wake = () => {
      if (onScreen && !document.hidden && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    function frame(now) {
      raf = 0;
      if (!onScreen || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const box = art.getBoundingClientRect();
      if (box.width > 0 && box.height > 0) {
        const idle = now - sharedPointer.at > 2600;
        if (idle && now > wander.until) {
          wander = {
            x: (Math.random() - 0.5) * box.width * 0.9,
            y: (Math.random() - 0.35) * box.height * 0.5,
            until: now + 1300 + Math.random() * 2200,
          };
        }
        if (now - blinkStart > 270) {
          blinkStart = now + 2400 + Math.random() * 3800;
        }
        const blink = blinkAt(now - blinkStart);
        const k = 1 - Math.exp(-dt / GAZE.ease);

        for (let i = 0; i < eyeEls.length; i++) {
          const eye = DEFAULT_EYES[i];
          if (!eye) continue;
          const cx = box.left + eye.x * box.width;
          const cy = box.top + eye.y * box.height;
          const want = gazeFor(
            (idle ? cx + wander.x : sharedPointer.x) - cx,
            (idle ? cy + wander.y : sharedPointer.y) - cy,
            eye.r * 2 * box.width
          );
          const s = look[i];
          s.x += (want.x - s.x) * k;
          s.y += (want.y - s.y) * k;
          const p = pupilPose(s.x, s.y);
          pupils[i].style.transform =
            'translate(' +
            p.x.toFixed(2) +
            '%,' +
            p.y.toFixed(2) +
            '%) rotate(' +
            p.angle.toFixed(3) +
            'rad) scaleX(' +
            p.squash.toFixed(3) +
            ')';
          eyeEls[i].style.setProperty('--fgf-lid', (lidFor(s.y, blink) * 100).toFixed(2) + '%');
        }
      }
      raf = requestAnimationFrame(frame);
    }

    const io = new IntersectionObserver(
      (entries) => {
        onScreen = Boolean(entries[0] && entries[0].isIntersecting);
        wake();
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(root);

    wakeCallbacks.add(wake);
    cleanupCallbacks.add(() => {
      cancelAnimationFrame(raf);
      raf = 0;
      io.disconnect();
      wakeCallbacks.delete(wake);
    });
  }

  if (img.complete && img.naturalWidth > 0) {
    markReady();
  } else {
    img.addEventListener('load', markReady, { once: true });
  }
}

document.querySelectorAll('[data-fgf-footer], [data-fgf-surface]').forEach(mountGazeSurface);

/**
 * Shared Liquid Glass Navbar progressive-enhancement runtime across all 7 Bhaav Digital Agency pages.
 * Works together with the inline pre-paint positioning script inside <header> so:
 *  - First Paint renders the exact pill & GPU transition immediately (zero DCL backward yank/flash)
 *  - WebGL hands off seamlessly after any pre-paint glide finishes
 *  - Idle frames stop requestAnimationFrame completely (zero continuous GPU drain)
 *  - Browser Back/Forward (bfcache) and font/resize events stay pixel-aligned
 */

const BHAAV_NAV_ITEMS = [
  { match: "01._home", fx: "glow" },
  { match: "02._about_us", fx: "wave" },
  { match: "03._services", fx: "spin" },
  { match: "04._portfolio", fx: "pop" },
  { match: "05._bhaav_podcast_studio", fx: "drop" },
  { match: "06._gst_business_services", fx: "pop" },
  { match: "07._contact_us", fx: "plane" },
];

const PAD = 14;
const TRANSITION_KEY = "bhaav:navTransition";

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FRAG = `precision highp float;
uniform vec2 uRes;uniform float uDpr;uniform float uTime;uniform vec4 uPill;
uniform vec4 uBlob[6];uniform float uSy[6];uniform vec4 uRip[6];uniform vec3 uMouse;uniform float uDark;uniform float uAmb;
uniform float uSatCount;uniform float uRipCount;
float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float sdCap(vec2 p,vec4 B,float sy){p-=B.xy;p.y/=sy;p.x=max(abs(p.x)-B.z,0.);return(length(p)-B.w)*min(1.,sy);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float dropD(vec2 p){
 float d=smin(sdCap(p,uBlob[0],uSy[0]),sdCap(p,uBlob[1],uSy[1]),13.);
 if(uSatCount>.5){
  for(int i=2;i<6;i++){if(uBlob[i].w>.5){d=smin(d,sdCap(p,uBlob[i],uSy[i]),13.);}}
 }
 return d;
}
float pillD(vec2 p){vec2 h=uPill.zw*.5;return sdRB(p-uPill.xy-h,h,h.y);}
float lens(float d,float w){float t=clamp(-d/w,0.,1.);return sqrt(1.-(1.-t)*(1.-t));}
float waves(vec2 p){float w=0.;
 if(uRipCount>.5){
  for(int i=0;i<6;i++){vec4 R=uRip[i];if(R.w>0.){float x=length(p-R.xy)-R.z*240.;w+=R.w*exp(-R.z*1.7)*sin(x*.3)*exp(-x*x/700.);}}
 }
 if(uMouse.z>.005){
  vec2 m=p-uMouse.xy;w+=uMouse.z*3.6*exp(-dot(m,m)/1000.);
 }
 if(uAmb>.5){
  w+=uAmb*(sin(p.x*.05+uTime*1.2)*.45+sin(p.x*.13-uTime*.85+p.y*.2)*.25);
 }
 return w;
}
float H(vec2 p){float dp=pillD(p);return lens(dp,uPill.w*.36)*2.4+lens(dropD(p),11.)*7.5+waves(p)*smoothstep(0.,7.,-dp);}
float caus(vec2 p,float t){vec2 q=p;float c=0.;for(int i=0;i<2;i++){q+=vec2(sin(q.y*1.1+t),cos(q.x*1.3-t*.7))*.6;c+=1./(1.+16.*abs(sin(q.x)*sin(q.y)));}return c*.5;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,uRes.y*uDpr-gl_FragCoord.y)/uDpr;
 float dp=pillD(p);float dd=dropD(p);
 float h0=H(p);vec3 n=normalize(vec3(h0-H(p+vec2(1.,0.)),h0-H(p+vec2(0.,1.)),1.));
 vec3 V=vec3(0.,0.,1.);
 float spec=pow(max(dot(reflect(-normalize(vec3(-.45,-.8,.85)),n),V),0.),70.);
 float spec2=pow(max(dot(reflect(-normalize(vec3(.6,.75,.7)),n),V),0.),22.)*.3;
 float fres=clamp((1.-n.z)*4.,0.,1.);
 vec3 irid=.5+.5*cos(6.2831*(vec3(0.,.33,.67)+fres*.85+p.x*.0028+uTime*.035));
 float pm=smoothstep(1.,-1.,dp);float dm=smoothstep(1.,-1.,dd)*smoothstep(1.,-2.,dp);
 float sh=smoothstep(9.,-9.,dropD(p-vec2(0.,5.)))*(1.-dm)*pm*(.09+.06*uDark);
 vec3 c=vec3(0.,.14,.36)*sh;float a=sh;
 float pa=clamp(pm*(fres*.42+spec*.72+spec2),0.,1.);
 c=mix(vec3(1.),irid,.45*fres)*pa+c*(1.-pa);a=pa+a*(1.-pa);
 float th=lens(dd,11.);
 float cs=caus((p+n.xy*th*18.)*.085,uTime*.9);
 vec3 tint=mix(vec3(.68,.87,.99),vec3(.45,.76,1.),uDark);
 float rim=dm*(1.-smoothstep(0.,8.,-dd));
 float cres=dm*smoothstep(.12,.55,dot(n.xy,normalize(vec2(.55,.85))))*smoothstep(0.,3.,-dd);
 float body=.5+.5*clamp(-n.y*3.,-1.,1.);
 float da=dm*(.26+.14*body)*(1.-.28*uDark);vec3 dc=mix(tint,vec3(.96,.98,1.),body*.45);
 float la=rim*.26;vec3 lc=mix(vec3(0.,.28,.72),vec3(.1,.55,.95),uDark);dc=lc*la+dc*da*(1.-la);da=la+da*(1.-la);
 la=clamp(cres*.65+smoothstep(.6,1.,cs)*.22*th*dm,0.,1.);dc=vec3(1.)*la+dc*(1.-la);da=la+da*(1.-la);
 la=clamp(dm*(spec*1.05+spec2*.4),0.,1.);dc=vec3(1.)*la+dc*(1.-la);da=la+da*(1.-la);
 la=dm*smoothstep(-2.,0.,dd)*.4;dc=mix(vec3(1.),irid,.35)*la+dc*(1.-la);da=la+da*(1.-la);
 c=dc+c*(1.-da);a=da+a*(1.-da);
 gl_FragColor=vec4(c,a);
}`;

function detectActiveIndex(fallbackIdx) {
  const path = window.location.pathname || "";
  const idx = BHAAV_NAV_ITEMS.findIndex((item) => path.includes(item.match));
  return idx !== -1 ? idx : fallbackIdx;
}

function getNavigationType() {
  try {
    const entry = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    return entry && entry.type ? entry.type : "navigate";
  } catch {
    return "navigate";
  }
}

function consumeNavTransition(targetIdx) {
  try {
    const raw = sessionStorage.getItem(TRANSITION_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(TRANSITION_KEY);
    const data = JSON.parse(raw);
    if (
      data &&
      typeof data.from === "number" &&
      typeof data.to === "number" &&
      data.to === targetIdx &&
      data.from !== targetIdx &&
      Date.now() - Number(data.ts || 0) < 2500
    ) {
      return data.from;
    }
  } catch {}
  return null;
}

function saveNavTransition(fromIdx, toIdx) {
  try {
    sessionStorage.setItem(TRANSITION_KEY, JSON.stringify({ from: fromIdx, to: toIdx, ts: Date.now() }));
  } catch {}
}

function initGL(canvas) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;
  const compile = (type, src) => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = {};
  for (const name of ["uRes", "uDpr", "uTime", "uPill", "uBlob", "uSy", "uRip", "uMouse", "uDark", "uAmb", "uSatCount", "uRipCount"]) {
    u[name] = gl.getUniformLocation(prog, name);
  }
  return { gl, u };
}

function closeMobileMenu(restoreFocus = false) {
  const toggle = document.getElementById("mobile-menu-toggle");
  const menu = document.getElementById("mobile-menu");
  const wasOpen = menu && !menu.hasAttribute("hidden");
  if (wasOpen) {
    menu.setAttribute("hidden", "");
  }
  if (toggle) {
    toggle.setAttribute("aria-expanded", "false");
    if (restoreFocus && wasOpen) {
      toggle.focus();
    }
  }
}

function wireMobileMenu() {
  const toggle = document.getElementById("mobile-menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  if (menu.getAttribute("data-links-bound") !== "1") {
    menu.setAttribute("data-links-bound", "1");
    menu.querySelectorAll("a[href]").forEach((a) => {
      a.addEventListener("click", () => {
        closeMobileMenu(false);
      });
    });
  }

  if (menu.getAttribute("data-escape-bound") !== "1") {
    menu.setAttribute("data-escape-bound", "1");
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && !menu.hasAttribute("hidden")) {
        ev.preventDefault();
        closeMobileMenu(true);
      }
    });
  }
}

function initLiquidNavbar() {
  wireMobileMenu();

  const desktopMq = window.matchMedia("(min-width: 1024px)");
  const onViewportChange = (ev) => {
    if (ev.matches) {
      closeMobileMenu(false);
      enhanceDesktopNimbus();
    }
  };

  if (desktopMq.addEventListener) desktopMq.addEventListener("change", onViewportChange);
  else if (desktopMq.addListener) desktopMq.addListener(onViewportChange);

  if (desktopMq.matches) {
    closeMobileMenu(false);
    enhanceDesktopNimbus();
  }
}

function enhanceDesktopNimbus() {
  const mountNode = document.getElementById("liquid-navbar-mount");
  if (!mountNode) return;
  const nav = mountNode.querySelector(".nimbus-nav");
  if (!nav || nav.getAttribute("data-nav-enhanced") === "1") return;
  nav.setAttribute("data-nav-enhanced", "1");

  // Defensively remove any stray legacy trigger if injected inside .nimbus-nav
  nav.querySelectorAll("#industries-mega-trigger").forEach((stray) => stray.remove());

  const canvas = nav.querySelector(".nimbus-water");
  const drop = nav.querySelector(".nimbus-drop");
  const items = Array.from(nav.querySelectorAll(".nimbus-item"));
  if (!items.length) return;

  const fallbackIdx = parseInt(mountNode.getAttribute("data-active-index") || "0", 10) || 0;
  let current = detectActiveIndex(fallbackIdx);

  const mqCompact = window.matchMedia("(max-width: 1023px)");
  const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  const s = {
    a: { x: 0, v: 0 },
    b: { x: 0, v: 0 },
    sy: { s: 1, v: 0 },
    lead: 0,
    lagFrom: 0,
    sats: [],
    rips: [],
    t: { x: 0, cy: 0, q: 0, r: 20 },
    q: 0,
    mouse: { x: 0, y: 0, s: 0, on: false },
    moving: false,
    split: false,
    ready: false,
    w: 0,
    h: 0,
    visible: document.visibilityState !== "hidden",
    reduce: !!mqReduce.matches,
    raf: 0,
    last: 0,
    time: 0,
    glc: null,
    handoffTimer: 0,
  };

  function ensureGL() {
    if (s.glc || !canvas || !nav.offsetWidth || s.reduce) return false;
    s.glc = initGL(canvas);
    return !!s.glc;
  }

  function syncAriaCurrent(idx) {
    current = idx;
    items.forEach((el, i) => {
      if (i === idx) el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
      const label = (el.querySelector(".nimbus-label")?.textContent || el.textContent || "").trim();
      if (mqCompact.matches && label) el.setAttribute("title", label);
      else el.removeAttribute("title");
    });
  }

  function syncCompact() {
    const isCompact = !!mqCompact.matches;
    nav.setAttribute("data-compact", isCompact ? "true" : "false");
    syncAriaCurrent(current);
  }

  function isActive() {
    return (
      s.moving ||
      s.rips.length > 0 ||
      s.sats.length > 0 ||
      s.mouse.s > 0.01 ||
      s.mouse.on ||
      Math.abs(s.q - s.t.q) > 0.25
    );
  }

  function draw() {
    const T = s.t;
    const sep = Math.abs(s.a.x - s.b.x);
    const thin = Math.min(sep / (2 * (s.q + T.r) || 1), 1);
    const r = T.r * (1 - 0.3 * thin);

    if (s.glc && nav.getAttribute("data-gl") === "on") {
      const { gl: g, u } = s.glc;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      g.viewport(0, 0, g.drawingBufferWidth, g.drawingBufferHeight);
      g.uniform2f(u.uRes, s.w + PAD * 2, s.h + PAD * 2);
      g.uniform1f(u.uDpr, dpr);
      g.uniform1f(u.uTime, s.time);
      g.uniform4f(u.uPill, PAD, PAD, s.w, s.h);

      const blobs = new Float32Array(24);
      const sy = new Float32Array(6).fill(1);
      const head = s.lead === 0 ? s.a : s.b;
      const tail = s.lead === 0 ? s.b : s.a;
      blobs.set(
        [
          head.x,
          T.cy,
          s.q * (1 - 0.25 * thin),
          T.r * (1 - 0.12 * thin),
          tail.x,
          T.cy,
          s.q * (1 - 0.8 * thin),
          T.r * (1 - 0.5 * thin),
        ],
        0,
      );
      sy[0] = sy[1] = s.sy.s;
      const satsSlice = s.sats.slice(0, 4);
      satsSlice.forEach((d, i) => blobs.set([d.x, d.y, 0, d.r], 8 + i * 4));
      g.uniform4fv(u.uBlob, blobs);
      g.uniform1fv(u.uSy, sy);

      const ripsSlice = s.rips.slice(-6);
      const rips = new Float32Array(24);
      ripsSlice.forEach((p, i) => rips.set([p.x, p.y, p.age, p.amp], i * 4));
      g.uniform4fv(u.uRip, rips);
      g.uniform3f(u.uMouse, s.mouse.x, s.mouse.y, s.mouse.s);
      g.uniform1f(u.uDark, nav.getAttribute("data-tone") === "dark" ? 1 : 0);
      g.uniform1f(u.uAmb, !s.reduce && isActive() ? 1 : 0);
      g.uniform1f(u.uSatCount, satsSlice.length);
      g.uniform1f(u.uRipCount, ripsSlice.length);
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT);
      g.drawArrays(g.TRIANGLES, 0, 3);
    } else if (drop && nav.getAttribute("data-drop-glide") !== "1") {
      const left = Math.min(s.a.x, s.b.x) - s.q - r - PAD;
      const width = sep + 2 * (s.q + r);
      drop.style.width = `${width}px`;
      drop.style.transform = `translate3d(${left}px, 0, 0) scaleY(${s.sy.s})`;
      nav.setAttribute("data-drop-pos", "1");
    }
  }

  function step(dt, now) {
    const T = s.t;
    s.time += dt;
    s.q += (T.q - s.q) * Math.min(1, dt * 12);
    const bodies = [s.a, s.b];
    let still = true;

    if (s.reduce) {
      s.a.x = s.b.x = T.x;
      s.a.v = s.b.v = 0;
      s.sy.s = 1;
      s.sats = [];
    } else {
      bodies.forEach((B, i) => {
        const isLead = i === s.lead;
        const k = isLead ? 210 : 72;
        const c = isLead ? 25 : 13;
        const f = !isLead && now < s.lagFrom ? 0.08 : 1;
        B.v += (k * (T.x - B.x) - c * B.v) * dt * f;
        B.x += B.v * dt;
        const lo = PAD + 5 + s.q + T.r - 3;
        const hi = PAD + s.w - 5 - s.q - T.r + 3;
        if (B.x < lo || B.x > hi) {
          s.sy.v -= Math.min(Math.abs(B.v), 900) * 0.0016;
          B.x = Math.max(lo, Math.min(hi, B.x));
          B.v *= -0.25;
        }
        if (Math.abs(T.x - B.x) > 0.3 || Math.abs(B.v) > 3) still = false;
      });

      const L = bodies[s.lead];
      const syT = 1 - 0.2 * Math.min(Math.abs(L.v) / 1500, 1);
      s.sy.v += (280 * (syT - s.sy.s) - 9 * s.sy.v) * dt;
      s.sy.s += s.sy.v * dt;
      if (Math.abs(s.sy.s - 1) > 0.002 || Math.abs(s.sy.v) > 0.02) still = false;

      const sep = Math.abs(s.a.x - s.b.x);
      const r = T.r * (1 - 0.3 * Math.min(sep / (2 * (T.q + T.r) || 1), 1));
      if (!s.split && s.moving && sep - 2 * T.q - 2 * r > -6) {
        s.split = true;
        const lo = bodies[1 - s.lead];
        const hi = bodies[s.lead];
        [0.3, 0.5, 0.72].forEach((t, j) => {
          s.sats.push({
            x: lo.x + (hi.x - lo.x) * t + (Math.random() - 0.5) * 6,
            y: T.cy + (Math.random() - 0.5) * 10,
            vx: (lo.v + hi.v) * 0.45,
            vy: (Math.random() - 0.5) * 60,
            r: 5 + Math.random() * 3 - j * 0.5,
            k: 70 + Math.random() * 90,
          });
        });
      }

      s.sats = s.sats.filter((d) => {
        d.vx += (d.k * (T.x - d.x) - 9 * d.vx) * dt;
        d.vy += (90 * (T.cy - d.y) - 7 * d.vy) * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.x = Math.max(PAD + 8 + d.r, Math.min(PAD + s.w - 8 - d.r, d.x));
        d.y = Math.max(T.cy - T.r + d.r, Math.min(T.cy + T.r - d.r, d.y));
        if (Math.abs(T.x - d.x) < T.q + T.r * 0.5) d.r -= dt * 26;
        return d.r > 0.6;
      });
      if (s.sats.length) still = false;
    }

    if (s.moving && still) {
      s.moving = false;
      s.a.x = s.b.x = T.x;
      s.a.v = s.b.v = 0;
      s.sy.s = 1;
      s.sy.v = 0;
      if (s.split || !s.reduce) s.rips.push({ x: T.x, y: T.cy, age: 0, amp: s.split ? 0.9 : 0.6 });
    }

    s.rips.forEach((p) => {
      p.age += dt;
    });
    s.rips = s.rips.filter((p) => p.age < 2.0);

    const targetMouse = s.mouse.on ? 1 : 0;
    s.mouse.s += (targetMouse - s.mouse.s) * Math.min(1, dt * 7);
  }

  function loop() {
    if (s.raf || !s.visible || nav.getAttribute("data-drop-glide") === "1") return;
    s.last = performance.now();
    const tick = (now) => {
      s.raf = 0;
      if (!s.visible) return;
      const dt = Math.min((now - s.last) / 1000, 1 / 30);
      s.last = now;
      step(dt, now);
      draw();
      if (!s.reduce && isActive()) {
        s.raf = requestAnimationFrame(tick);
      }
    };
    s.raf = requestAnimationFrame(tick);
  }

  function syncCanvasSize() {
    if (!canvas || !s.w || !s.h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = s.w + PAD * 2;
    const Hh = s.h + PAD * 2;
    const targetW = Math.round(W * dpr);
    const targetH = Math.round(Hh * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${Hh}px`;
    }
  }

  function measure(snapIfSettled = false) {
    const el = items[current];
    if (!el || !nav.offsetWidth || !el.offsetWidth) return false;
    s.w = nav.offsetWidth;
    s.h = nav.offsetHeight;
    const T = s.t;
    T.r = el.offsetHeight / 2;
    T.q = Math.max(0, el.offsetWidth / 2 - T.r);
    T.cy = PAD + el.offsetTop + el.offsetHeight / 2;
    const nx = PAD + el.offsetLeft + el.offsetWidth / 2;

    if (!s.ready || (snapIfSettled && !s.moving)) {
      s.a.x = s.b.x = nx;
      s.a.v = s.b.v = 0;
      s.q = T.q;
      s.sy.s = 1;
      s.sy.v = 0;
      s.ready = true;
    } else if (Math.abs(nx - T.x) > 0.5 && !snapIfSettled) {
      s.lead = Math.abs(nx - s.a.x) <= Math.abs(nx - s.b.x) ? 0 : 1;
      s.lagFrom = performance.now() + 70;
      s.moving = true;
      s.split = false;
    }
    T.x = nx;
    if (drop && nav.getAttribute("data-drop-glide") !== "1") {
      drop.style.width = `${el.offsetWidth}px`;
      drop.style.transform = `translate3d(${el.offsetLeft}px, 0, 0)`;
    }
    syncCanvasSize();
    return true;
  }

  function triggerIconFx(i) {
    if (s.reduce) return;
    const meta = BHAAV_NAV_ITEMS[i];
    const fxKind = (meta && meta.fx) || "pop";
    const ico = items[i] && items[i].querySelector(".nv-ico");
    if (!ico) return;
    ico.removeAttribute("data-fx");
    void ico.offsetWidth;
    ico.setAttribute("data-fx", fxKind);
  }

  function handoffToWebGL(compileGL = false) {
    window.clearTimeout(s.handoffTimer);
    nav.removeAttribute("data-drop-glide");
    if (measure(true)) {
      if (compileGL) ensureGL();
      if (s.glc) {
        nav.setAttribute("data-gl", "on");
        draw();
      } else {
        nav.setAttribute("data-gl", "off");
        draw();
      }
      if (isActive()) loop();
    }
  }

  function activateWebGLOnDemand() {
    if (s.reduce || s.glc) return;
    if (ensureGL()) {
      nav.setAttribute("data-gl", "on");
      draw();
    }
  }

  function localPoint(clientX, clientY) {
    const r = nav.getBoundingClientRect();
    return { x: clientX - r.left + PAD, y: clientY - r.top + PAD };
  }

  function addRipple(x, y, amp) {
    if (s.reduce || nav.getAttribute("data-drop-glide") === "1") return;
    s.rips.push({ x, y, age: 0, amp });
    loop();
  }

  // Initial sync: respect any already-running CSS GPU glide from the inline <header> script!
  syncCompact();
  const isGlidingNow = nav.getAttribute("data-drop-glide") === "1";

  if (isGlidingNow) {
    triggerIconFx(current);
    const finishGlide = () => {
      if (nav.getAttribute("data-drop-glide") === "1") handoffToWebGL(false);
    };
    const onEnd = (ev) => {
      if (ev.target === drop && ev.propertyName === "transform") {
        drop.removeEventListener("transitionend", onEnd);
        finishGlide();
      }
    };
    if (drop) {
      drop.addEventListener("transitionend", onEnd);
    }
    s.handoffTimer = window.setTimeout(() => {
      if (drop) drop.removeEventListener("transitionend", onEnd);
      finishGlide();
    }, 390);
  } else if (nav.offsetWidth > 0) {
    handoffToWebGL(false);
  }

  const scheduleDeferredGL = () => {
    window.setTimeout(() => {
      if (!nav.isConnected || s.glc || s.reduce) return;
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => activateWebGLOnDemand(), { timeout: 1200 });
      } else {
        activateWebGLOnDemand();
      }
    }, 2600);
  };
  if (document.readyState === "complete") {
    scheduleDeferredGL();
  } else {
    window.addEventListener("load", scheduleDeferredGL, { once: true });
  }

  const ac = typeof AbortController !== "undefined" ? new AbortController() : null;
  const sig = ac ? { signal: ac.signal } : undefined;

  const onPrerenderActivation = () => {
    const navType = getNavigationType();
    if (s.reduce || navType === "back_forward" || navType === "reload") return;
    const fromIdx = consumeNavTransition(current);
    if (fromIdx !== null && fromIdx !== current && items[fromIdx] && items[current]) {
      const elFrom = items[fromIdx];
      const fromX = PAD + elFrom.offsetLeft + elFrom.offsetWidth / 2;
      const fromQ = Math.max(0, elFrom.offsetWidth / 2 - elFrom.offsetHeight / 2);
      s.a.x = s.b.x = fromX;
      s.q = fromQ;
      s.ready = true;
      measure(false);
      s.lead = Math.abs(s.t.x - s.a.x) <= Math.abs(s.t.x - s.b.x) ? 0 : 1;
      s.lagFrom = performance.now() + 55;
      s.moving = true;
      s.split = false;
      triggerIconFx(current);
      if (s.glc) nav.setAttribute("data-gl", "on");
      draw();
      loop();
    }
  };
  document.addEventListener("prerenderingchange", onPrerenderActivation, sig);

  items.forEach((el, i) => {
    el.addEventListener(
      "click",
      (ev) => {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button !== 0) return;
        if (i === current) {
          ev.preventDefault();
          triggerIconFx(i);
          const rect = el.getBoundingClientRect();
          const pt = localPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
          addRipple(pt.x, pt.y, 0.85);
          return;
        }
        // Navigate IMMEDIATELY without blocking on any timer or mutating outgoing aria-current
        saveNavTransition(current, i);
      },
      sig,
    );
  });

  nav.addEventListener(
    "keydown",
    (ev) => {
      if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
      ev.preventDefault();
      const focused = document.activeElement;
      const focusedIdx = items.indexOf(focused);
      const base = focusedIdx !== -1 ? focusedIdx : current;
      const next = (base + (ev.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
      if (items[next]) items[next].focus();
    },
    sig,
  );

  nav.addEventListener(
    "pointermove",
    (ev) => {
      if (ev.pointerType !== "mouse" || s.reduce) return;
      activateWebGLOnDemand();
      const p = localPoint(ev.clientX, ev.clientY);
      s.mouse.x = p.x;
      s.mouse.y = p.y;
      s.mouse.on = true;
      loop();
    },
    { ...(sig || {}), passive: true },
  );

  nav.addEventListener(
    "pointerleave",
    () => {
      s.mouse.on = false;
      if (s.mouse.s > 0.01) loop();
    },
    sig,
  );

  nav.addEventListener(
    "pointerdown",
    (ev) => {
      activateWebGLOnDemand();
      const p = localPoint(ev.clientX, ev.clientY);
      addRipple(p.x, p.y, 0.7);
    },
    { ...(sig || {}), passive: true },
  );

  if (canvas) {
    canvas.addEventListener(
      "webglcontextlost",
      (ev) => {
        ev.preventDefault();
        s.glc = null;
        nav.setAttribute("data-gl", "off");
        draw();
      },
      sig,
    );
  }

  let lastW = nav.offsetWidth;
  let lastH = nav.offsetHeight;
  const ro =
    typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(() => {
          if (nav.getAttribute("data-drop-glide") === "1") return;
          const w = nav.offsetWidth;
          const h = nav.offsetHeight;
          if (w > 0 && (w !== lastW || h !== lastH)) {
            lastW = w;
            lastH = h;
            if (!s.glc && ensureGL()) {
              nav.setAttribute("data-gl", "on");
            }
            if (measure(!s.moving)) draw();
          }
        })
      : null;
  if (ro) ro.observe(nav);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!nav.isConnected) return;
      if (nav.getAttribute("data-drop-glide") === "1") {
        // Re-target smooth CSS glide endpoint cleanly if fonts widened labels mid-glide
        const activeEl = items[current];
        if (drop && activeEl && activeEl.offsetWidth) {
          drop.style.width = `${activeEl.offsetWidth}px`;
          drop.style.transform = `translate3d(${activeEl.offsetLeft}px, 0, 0)`;
        }
        return;
      }
      if (measure(!s.moving)) draw();
    });
  }

  const io =
    typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          s.visible = !!entry.isIntersecting && document.visibilityState !== "hidden";
          if (s.visible && isActive()) loop();
          else if (!s.visible && s.raf) {
            cancelAnimationFrame(s.raf);
            s.raf = 0;
          }
        })
      : null;
  if (io) io.observe(nav);

  const onVis = () => {
    s.visible = document.visibilityState !== "hidden";
    if (s.visible && isActive()) loop();
    else if (!s.visible && s.raf) {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    }
  };
  document.addEventListener("visibilitychange", onVis, sig);

  const onCompactChange = () => {
    syncCompact();
    nav.removeAttribute("data-drop-glide");
    if (measure(true)) draw();
  };
  if (mqCompact.addEventListener) mqCompact.addEventListener("change", onCompactChange, sig);
  else if (mqCompact.addListener) mqCompact.addListener(onCompactChange);

  const onReduceChange = () => {
    s.reduce = !!mqReduce.matches;
    if (s.reduce) {
      nav.removeAttribute("data-drop-glide");
      s.moving = false;
      s.sats = [];
      s.rips = [];
      if (measure(true)) draw();
    }
  };
  if (mqReduce.addEventListener) mqReduce.addEventListener("change", onReduceChange, sig);
  else if (mqReduce.addListener) mqReduce.addListener(onReduceChange);

  const syncFromHistory = () => {
    window.clearTimeout(s.handoffTimer);
    nav.removeAttribute("data-drop-glide");
    closeMobileMenu();
    try {
      sessionStorage.removeItem(TRANSITION_KEY);
    } catch {}
    const trueIdx = detectActiveIndex(fallbackIdx);
    syncAriaCurrent(trueIdx);
    syncCompact();
    s.moving = false;
    s.split = false;
    s.sats = [];
    s.rips = [];
    s.mouse.on = false;
    s.mouse.s = 0;
    if (s.raf) {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    }
    if (measure(true)) {
      nav.setAttribute("data-gl", s.glc ? "on" : "off");
      if (!s.glc) nav.setAttribute("data-drop-pos", "1");
      draw();
    }
  };

  window.addEventListener(
    "pageshow",
    (ev) => {
      if (ev.persisted || detectActiveIndex(fallbackIdx) !== current) {
        syncFromHistory();
      }
    },
    sig,
  );
  window.addEventListener("popstate", syncFromHistory, sig);

  window.addEventListener(
    "pagehide",
    () => {
      window.clearTimeout(s.handoffTimer);
      if (s.raf) {
        cancelAnimationFrame(s.raf);
        s.raf = 0;
      }
    },
    sig,
  );
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initLiquidNavbar, { once: true });
} else {
  initLiquidNavbar();
}

/**
 * Bhaav Digital Agency — Shared Lightweight Scroll Reveal, Hover & Cursor Interaction Runtime
 * - Runs lazily after DOM ready without blocking initial paint or LCP
 * - Fine-pointer cursor spotlight & sheen disabled cleanly on touch devices and prefers-reduced-motion
 * - Zero global cursor replacement, zero continuous background rAF loops, zero layout recalculation loops
 */

(function initBhaavMotion() {
  if (typeof window === "undefined" || window.__bhaavMotionInit) return;
  window.__bhaavMotionInit = true;

  const reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer =
    !reduceMotion &&
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const root = document.documentElement;
  const cleanupListeners = [];

  function enhanceSemanticTargets() {
    // 1. Tag hero spotlights cleanly (selective hero & showcase containers, never every section)
    const spotlightSelectors = [
      "#cinematic-hero-section",
      "main > section:first-of-type",
      "#featured-projects-carousel",
      "#podcast-conversion-cta",
    ];
    spotlightSelectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        el.classList.add("bm-spotlight");
        if (el.id === "podcast-conversion-cta" || el.classList.contains("bg-primary-navy")) {
          el.classList.add("bm-spotlight--dark");
        }
      });
    });

    // 2. Hero subtle staggered entrance on non-pinned subpages (Home #cinematic-hero-section uses its own GSAP entrance)
    const firstHero = document.querySelector("#cinematic-hero-section, main > section:first-of-type");
    if (firstHero && firstHero.id !== "cinematic-hero-section" && !reduceMotion) {
      const h1 = firstHero.querySelector("h1");
      const lead = firstHero.querySelector("h1 + p");
      const ctas = firstHero.querySelector("h1 ~ div a[href]");
      if (h1) h1.classList.add("bm-hero-rise");
      if (lead) lead.classList.add("bm-hero-rise-delay-1");
      if (ctas && ctas.parentElement) ctas.parentElement.classList.add("bm-hero-rise-delay-2");
    }

    // 3. Enhance interactive cards uniformly (excluding GlassFolder .gf-root and fuzzy footer)
    const cardSelectors = [
      ".stacked-cards-section article[data-component-id='card-action']",
      ".project-card",
      "#studio-services article",
      "[data-reel-card]",
      ".service-card",
      ".gr-card",
      "main section article:not(.stacked-card)",
    ];
    const cardSet = new Set();
    cardSelectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((card) => {
        if (card.closest(".gf-root") || card.closest("[data-fgf-footer]")) return;
        cardSet.add(card);
        card.classList.add("bm-card");

        // Mark icon tile & link arrow inside card
        const tile = card.querySelector("div > .w-10.h-10, div > .w-11.h-11");
        if (tile) {
          tile.classList.add("bm-icon-tile");
          const svg = tile.querySelector("svg");
          if (svg) svg.classList.add("bm-icon-svg");
          const sym = tile.querySelector(".material-symbols-outlined");
          if (sym) {
            const name = sym.textContent.trim();
            if (name === "mic") sym.classList.add("bm-ico-mic");
            else if (name === "graphic_eq") sym.classList.add("bm-ico-wave");
            else if (name === "palette" || name === "movie_edit") sym.classList.add("bm-ico-tilt");
          }
        }
        card.querySelectorAll("footer a, a[href]").forEach((lnk) => {
          if (lnk.querySelector(".material-symbols-outlined")) {
            lnk.classList.add("bm-card-link");
          }
        });
      });
    });

    // 4. Media frames & inline arrow/text links
    document.querySelectorAll("main img").forEach((img) => {
      if (img.closest(".gf-root") || img.closest("[data-fgf-stage]")) return;
      const box = img.parentElement;
      if (box && (box.classList.contains("overflow-hidden") || box.tagName === "ARTICLE")) {
        img.classList.add("bm-media-img");
        if (box.classList.contains("rounded-lg") || box.classList.contains("rounded-xl")) {
          if (!box.closest("#hero-visual-stage") && !box.closest(".stacked-card")) {
            box.classList.add("bm-tilt-media");
          }
        }
      }
    });

    document.querySelectorAll("main a").forEach((a) => {
      if (a.classList.contains("underline")) a.classList.add("bm-text-link");
      if (a.querySelector(".material-symbols-outlined:last-child") && !a.closest("article")) {
        a.classList.add("bm-arrow-link");
      }
    });

    // Smooth class hook when Portfolio filters toggle visible project cards
    const filterButtons = document.querySelectorAll(".filter-btn, #portfolio-reset-filter");
    if (filterButtons.length) {
      filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          requestAnimationFrame(() => {
            document.querySelectorAll(".project-card:not([hidden])").forEach((c) => {
              c.classList.remove("bm-filtered-in");
              void c.offsetWidth;
              c.classList.add("bm-filtered-in");
            });
          });
        });
      });
    }
  }

  function setupScrollReveals() {
    if (reduceMotion || typeof IntersectionObserver === "undefined") return;

    const vh = window.innerHeight || 800;
    const targets = new Set();

    // Select below-the-fold cards, headings, and FAQ groups safely without breaking content-visibility
    const candidates = document.querySelectorAll(
      ".stacked-cards-section article[data-component-id='card-action'], " +
        ".project-card, #studio-services article, [data-reel-card], " +
        "main section:not(#cinematic-hero-section):not([data-category-section]) > div > div > h2, " +
        "#gst-faq details, #portfolio-faq details, #contact-faq details, #podcast-faq details"
    );

    // Phase 1: Batch all layout reads before mutating styles/attributes to avoid forced synchronous reflow
    const pendingItems = [];
    let batchStagger = 0;
    let lastTop = -1;
    candidates.forEach((el) => {
      if (el.closest("[data-category-section]") && !el.closest("#ecommerce-platform-development")) return;
      if (el.hasAttribute("hidden") || el.closest("[hidden], .hidden")) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width && !rect.height) return;
      // NEVER hide anything already in or above the current viewport!
      if (rect.top <= vh * 0.94) return;
      if (Math.abs(rect.top - lastTop) < 40) batchStagger = (batchStagger + 1) % 4;
      else batchStagger = 0;
      lastTop = rect.top;
      pendingItems.push({ el, delay: batchStagger * 55 });
    });

    // Phase 2: Batch all DOM writes together
    pendingItems.forEach(({ el, delay }) => {
      el.style.setProperty("--bm-delay", `${delay}ms`);
      el.setAttribute("data-bm-reveal", "pending");
      targets.add(el);
    });

    if (!targets.size) return;

    const revealEl = (el, observer) => {
      if (!targets.has(el)) return;
      targets.delete(el);
      if (observer) observer.unobserve(el);
      el.setAttribute("data-bm-reveal", "visible");
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) revealEl(entry.target, io);
        });
      },
      { rootMargin: "80px 0px 80px 0px", threshold: 0.01 }
    );

    targets.forEach((t) => io.observe(t));

    // Passive scroll sweep guarantees fast jumps or anchor links never leave elements pending
    let scrollRaf = 0;
    const sweepPassed = () => {
      scrollRaf = 0;
      const curVh = window.innerHeight || 800;
      targets.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= curVh + 60) revealEl(el, io);
      });
      if (!targets.size) {
        window.removeEventListener("scroll", onScrollSweep);
        window.removeEventListener("resize", onScrollSweep);
      }
    };
    const onScrollSweep = () => {
      if (!scrollRaf && targets.size) scrollRaf = requestAnimationFrame(sweepPassed);
    };
    window.addEventListener("scroll", onScrollSweep, { passive: true });
    window.addEventListener("resize", onScrollSweep, { passive: true });
    cleanupListeners.push(() => {
      window.removeEventListener("scroll", onScrollSweep);
      window.removeEventListener("resize", onScrollSweep);
      cancelAnimationFrame(scrollRaf);
      io.disconnect();
    });
  }

  function setupDesktopPointerEffects() {
    if (!finePointer) return;

    // 1. Subtle section cursor spotlight (delegated per active spotlight, 1 rAF per move)
    document.querySelectorAll(".bm-spotlight").forEach((el) => {
      let raf = 0;
      let mx = 0;
      let my = 0;
      const paint = () => {
        raf = 0;
        el.style.setProperty("--bm-mx", `${mx}px`);
        el.style.setProperty("--bm-my", `${my}px`);
        el.style.setProperty("--bm-spot-on", "1");
      };
      const onMove = (ev) => {
        if (ev.pointerType !== "mouse" && ev.pointerType !== "pen") return;
        const r = el.getBoundingClientRect();
        mx = Math.round(ev.clientX - r.left);
        my = Math.round(ev.clientY - r.top);
        if (!raf) raf = requestAnimationFrame(paint);
      };
      const onLeave = () => {
        cancelAnimationFrame(raf);
        raf = 0;
        el.style.setProperty("--bm-spot-on", "0");
      };
      el.addEventListener("pointermove", onMove, { passive: true });
      el.addEventListener("pointerleave", onLeave, { passive: true });
      cleanupListeners.push(() => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        cancelAnimationFrame(raf);
      });
    });

    // 2. Delegated card pointer-follow soft blue highlight + selective media tilt
    let activeCard = null;
    let cardRaf = 0;
    let cx = 0;
    let cy = 0;
    const paintCard = () => {
      cardRaf = 0;
      if (!activeCard) return;
      activeCard.style.setProperty("--bm-cx", `${cx}px`);
      activeCard.style.setProperty("--bm-cy", `${cy}px`);
      activeCard.style.setProperty("--bm-card-on", "1");
    };

    const mainEl = document.querySelector("main");
    if (mainEl) {
      const onMainMove = (ev) => {
        if (ev.pointerType !== "mouse" && ev.pointerType !== "pen") return;
        const card = ev.target && ev.target.closest ? ev.target.closest(".bm-card") : null;
        if (activeCard && activeCard !== card) {
          activeCard.style.setProperty("--bm-card-on", "0");
        }
        activeCard = card;
        if (card) {
          const r = card.getBoundingClientRect();
          cx = Math.round(ev.clientX - r.left);
          cy = Math.round(ev.clientY - r.top);
          if (!cardRaf) cardRaf = requestAnimationFrame(paintCard);
        }
      };
      const onMainLeave = () => {
        if (activeCard) activeCard.style.setProperty("--bm-card-on", "0");
        activeCard = null;
        cancelAnimationFrame(cardRaf);
        cardRaf = 0;
      };
      mainEl.addEventListener("pointermove", onMainMove, { passive: true });
      mainEl.addEventListener("pointerleave", onMainLeave, { passive: true });
      cleanupListeners.push(() => {
        mainEl.removeEventListener("pointermove", onMainMove);
        mainEl.removeEventListener("pointerleave", onMainLeave);
        cancelAnimationFrame(cardRaf);
      });
    }

    // 3. Selective subtle tilt on .bm-tilt-media visual frames only (max +/- 2.5 deg)
    document.querySelectorAll(".bm-tilt-media").forEach((frame) => {
      let tRaf = 0;
      let rx = 0;
      let ry = 0;
      const paintTilt = () => {
        tRaf = 0;
        frame.style.setProperty("--bm-rx", `${rx.toFixed(2)}deg`);
        frame.style.setProperty("--bm-ry", `${ry.toFixed(2)}deg`);
      };
      const onMove = (ev) => {
        if (ev.pointerType !== "mouse" && ev.pointerType !== "pen") return;
        const r = frame.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const nx = ((ev.clientX - r.left) / r.width - 0.5) * 2;
        const ny = ((ev.clientY - r.top) / r.height - 0.5) * 2;
        rx = -ny * 2.2;
        ry = nx * 2.4;
        if (!tRaf) tRaf = requestAnimationFrame(paintTilt);
      };
      const onLeave = () => {
        rx = 0;
        ry = 0;
        if (!tRaf) tRaf = requestAnimationFrame(paintTilt);
      };
      frame.addEventListener("pointermove", onMove, { passive: true });
      frame.addEventListener("pointerleave", onLeave, { passive: true });
      cleanupListeners.push(() => {
        frame.removeEventListener("pointermove", onMove);
        frame.removeEventListener("pointerleave", onLeave);
        cancelAnimationFrame(tRaf);
      });
    });
  }

  const ARROW_SVG =
    '<svg class="bm-ihb-arrow shrink-0" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

  function extractCleanLabel(el) {
    const labelEl = el.querySelector("[data-submit-label], [data-design-text-token]");
    if (labelEl) return { text: labelEl.textContent.trim(), submitEl: labelEl.hasAttribute("data-submit-label") ? labelEl : null };
    const clone = el.cloneNode(true);
    clone.querySelectorAll(".material-symbols-outlined, svg, .sr-only").forEach((n) => n.remove());
    return { text: clone.textContent.trim().replace(/\s+/g, " "), submitEl: null };
  }

  function upgradeToIhb(el, variantClasses) {
    if (!el || el.classList.contains("bm-ihb") || el.classList.contains("bm-ihb-icon")) return;
    if (el.closest(".nimbus-nav") || el.closest(".gf-root") || el.closest("#digital-marketing-react-root")) return;

    const { text, submitEl } = extractCleanLabel(el);
    if (!text) return;

    // Preserve exact element node, href, type, aria attributes, and existing event handlers
    el.classList.remove(
      "bg-primary",
      "bg-surface",
      "bg-surface-subtle",
      "bg-primary-container",
      "text-on-primary",
      "text-on-primary-container",
      "text-primary",
      "text-on-surface",
      "border-outline",
      "border-outline-variant",
      "rounded",
      "rounded-md",
      "rounded-lg",
      "transition-colors",
      "duration-state-change",
      "ease-state-change",
      "hover:bg-primary-navy",
      "hover:bg-primary-container",
      "hover:bg-bright-blue",
      "hover:border-primary",
      "hover:text-primary-navy",
      "hover:text-primary",
      "hover:bg-surface/10"
    );
    el.classList.add("bm-ihb");
    variantClasses.forEach((c) => {
      if (c) el.classList.add(c);
    });

    const isHiddenNow = el.hasAttribute("hidden") || el.classList.contains("hidden");
    const baseSpan = document.createElement("span");
    baseSpan.className = "bm-ihb-base relative z-10 inline-flex items-center gap-2.5";

    const dotSpan = document.createElement("span");
    dotSpan.className = "bm-ihb-dot w-2.5 h-2.5 rounded-full shrink-0";
    dotSpan.setAttribute("aria-hidden", "true");

    const textSpan = submitEl || document.createElement("span");
    textSpan.className = "bm-ihb-text";
    textSpan.textContent = text;

    baseSpan.appendChild(dotSpan);
    baseSpan.appendChild(textSpan);

    const hoverSpan = document.createElement("span");
    hoverSpan.className = "bm-ihb-hover absolute inset-0 z-10 flex items-center justify-center gap-2 opacity-0 pointer-events-none text-white";
    hoverSpan.setAttribute("aria-hidden", "true");

    const hoverLabel = document.createElement("span");
    hoverLabel.textContent = text;
    hoverSpan.appendChild(hoverLabel);
    hoverSpan.insertAdjacentHTML("beforeend", ARROW_SVG);

    el.textContent = "";
    el.appendChild(baseSpan);
    el.appendChild(hoverSpan);
    if (isHiddenNow && !el.hasAttribute("hidden")) el.classList.add("hidden");

    // Keep submit button text in sync when LeadFormHandler temporarily sets "Preparing Enquiry Summary..."
    if (submitEl) {
      const mo = new MutationObserver(() => {
        const nextTxt = submitEl.textContent.trim();
        if (nextTxt && hoverLabel.textContent !== nextTxt) {
          hoverLabel.textContent = nextTxt;
        }
      });
      mo.observe(submitEl, { childList: true, characterData: true, subtree: true });
      cleanupListeners.push(() => mo.disconnect());
    }
  }

  function enhanceAllSiteButtons() {
    // 1. Mobile hamburger toggle & mobile drawer CTA (#mobile-menu)
    const mobToggle = document.getElementById("mobile-menu-toggle");
    if (mobToggle) mobToggle.classList.add("bm-ihb-icon");

    const mobDrawerCta = document.querySelector("#mobile-menu > nav > a:last-child");
    if (mobDrawerCta && /quote|book|consult|enquir/i.test(mobDrawerCta.textContent)) {
      upgradeToIhb(mobDrawerCta, ["bm-ihb--full"]);
    }

    // 2. Shared Footer CTA pills (WhatsApp, Instagram, Google Maps — all 7 pages)
    document.querySelectorAll("footer[data-fgf-footer] a[href]").forEach((a) => {
      const href = a.getAttribute("href") || "";
      if (href.includes("wa.me") || href.includes("instagram.com") || href.includes("maps.app.goo.gl")) {
        upgradeToIhb(a, ["bm-ihb--footer"]);
      }
    });

    // 3. Form submit buttons not already upgraded (Podcast & GST)
    document.querySelectorAll('main button[type="submit"]:not(.bm-ihb)').forEach((btn) => {
      upgradeToIhb(btn, ["bm-ihb--solid"]);
    });

    // 4. Primary, secondary, hero, card, and action buttons inside <main>
    document.querySelectorAll("main a, main button").forEach((el) => {
      if (el.classList.contains("bm-ihb") || el.classList.contains("bm-ihb-icon")) return;
      if (el.closest(".gf-root") || el.closest("#digital-marketing-react-root")) return;

      // Icon-only utility controls (carousels, lightbox, coverflow, reviews)
      if (
        el.id === "coverflow-prev" ||
        el.id === "coverflow-next" ||
        el.id === "lightbox-close" ||
        el.id === "lightbox-prev" ||
        el.id === "lightbox-next" ||
        el.hasAttribute("data-gr-prev") ||
        el.hasAttribute("data-gr-next") ||
        el.classList.contains("gr-nav-btn")
      ) {
        el.classList.add("bm-ihb-icon");
        if (el.id.startsWith("lightbox-")) el.classList.add("bm-ihb-icon--dark");
        return;
      }

      // Skip pagination dots
      if (el.classList.contains("gr-dot") || el.classList.contains("coverflow-dot")) return;

      // Podcast video/reel centered play indicator badge
      if (el.id === "podcast-video-trigger" || el.closest("[data-reel-card]")) {
        const badge =
          el.querySelector(".w-16.h-16, .w-14.h-14, span.rounded-full, span.inline-flex.rounded") ||
          el.querySelector("span > span.rounded-full");
        if (badge) {
          badge.classList.add("bm-ihb-icon", "bm-ihb-play");
        }
        return;
      }

      // Inline prose hyperlinks inside paragraphs/notices/summaries stay text links
      if (el.tagName === "A" && el.closest("p, li, details div, nav[aria-label='Breadcrumb']")) {
        return;
      }

      // Services card full-width buttons (Get a Quote for ...)
      if (el.matches("a[data-component-id='button-primary'].w-full")) {
        upgradeToIhb(el, ["bm-ihb--full", "bm-ihb--solid"]);
        return;
      }

      // Portfolio category filter buttons
      if (el.classList.contains("filter-btn")) {
        upgradeToIhb(el, ["bm-ihb--filter"]);
        return;
      }

      // Reviews "Read More" / "Read Less"
      if (el.classList.contains("gr-read-btn")) {
        upgradeToIhb(el, ["bm-ihb--compact"]);
        return;
      }

      // Button-styled links, dark banner CTAs, card footer actions, contact WhatsApp/Map, reset/clear buttons
      const isStyledBtn =
        el.getAttribute("data-component-id")?.startsWith("button-") ||
        el.id === "service-search-clear" ||
        el.id === "service-search-reset" ||
        el.id === "portfolio-reset-filter" ||
        el.id === "active-project-expand" ||
        el.id === "active-project-link" ||
        el.id === "lightbox-external-link" ||
        el.id === "contact-map-trigger" ||
        (el.classList.contains("inline-flex") && !el.closest("p")) ||
        (el.tagName === "A" && el.closest("#services-category-strip, #digital-marketing, #ecommerce-platform-development, #ai-ml-automation, #video-production, #migration-services")) ||
        (el.tagName === "A" && /arrow_forward|open_in_new/.test(el.textContent));

      if (!isStyledBtn) return;

      // Determine dark context vs compact context vs full hero CTA
      const onDarkContainer = el.closest(
        ".bg-primary-navy, .bg-gradient-to-r, #podcast-conversion-cta, #enquiry-form, #portfolio-lightbox"
      );
      const insideLightInnerCard = el.closest(".bg-surface, .bg-surface-subtle");
      const onDark =
        !!onDarkContainer &&
        !insideLightInnerCard &&
        el.id !== "contact-map-trigger" &&
        !el.classList.contains("text-primary-navy");
      const inCardOrStrip =
        !!el.closest("article") ||
        !!el.closest("#services-category-strip") ||
        el.id === "active-project-expand" ||
        el.id === "contact-map-trigger" ||
        el.id === "service-search-clear" ||
        el.id === "service-search-reset" ||
        el.id === "portfolio-reset-filter";

      const variants = [];
      if (onDark) variants.push("bm-ihb--on-dark");
      if (inCardOrStrip || el.closest("a.px-3")) variants.push("bm-ihb--compact");
      upgradeToIhb(el, variants);
    });

    // 5. FAQ <summary> circular chevron badge + GlassFolder .gf-key circular icon trigger
    document.querySelectorAll("details > summary > .material-symbols-outlined").forEach((sym) => {
      if (sym.parentElement.querySelector(".bm-faq-badge")) return;
      const badge = document.createElement("span");
      badge.className = "bm-faq-badge bm-ihb-icon";
      badge.setAttribute("aria-hidden", "true");
      sym.parentElement.replaceChild(badge, sym);
      badge.appendChild(sym);
    });

    document.querySelectorAll(".gf-key").forEach((k) => {
      k.classList.add("bm-ihb-icon");
    });

    // 6. Observe dynamic mounts (GoogleReviewsCarousel & PortfolioGlassFoldersIsland) once
    const reviewsRoot = document.getElementById("google-reviews-root");
    if (reviewsRoot && !reviewsRoot.dataset.bmObserved) {
      reviewsRoot.dataset.bmObserved = "1";
      const rmo = new MutationObserver(() => {
        reviewsRoot.querySelectorAll("[data-gr-prev], [data-gr-next], .gr-nav-btn").forEach((b) => b.classList.add("bm-ihb-icon"));
        reviewsRoot.querySelectorAll(".gr-read-btn").forEach((b) => upgradeToIhb(b, ["bm-ihb--compact"]));
      });
      rmo.observe(reviewsRoot, { childList: true, subtree: true });
      cleanupListeners.push(() => rmo.disconnect());
    }

    const gfRoot = document.getElementById("portfolio-glass-folders-root");
    if (gfRoot && !gfRoot.dataset.bmObserved) {
      gfRoot.dataset.bmObserved = "1";
      const gmo = new MutationObserver(() => {
        gfRoot.querySelectorAll(".gf-key").forEach((k) => k.classList.add("bm-ihb-icon"));
      });
      gmo.observe(gfRoot, { childList: true, subtree: true });
      cleanupListeners.push(() => gmo.disconnect());
    }
  }

  let started = false;
  function start() {
    if (started) return;
    started = true;
    enhanceAllSiteButtons();
    enhanceSemanticTargets();
    setupScrollReveals();
    setupDesktopPointerEffects();
  }

  function scheduleStart() {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(start, { timeout: 250 });
    } else if ("requestAnimationFrame" in window) {
      requestAnimationFrame(() => setTimeout(start, 0));
    } else {
      start();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleStart, { once: true });
  } else {
    scheduleStart();
  }

  window.addEventListener(
    "pagehide",
    () => {
      while (cleanupListeners.length) {
        const fn = cleanupListeners.pop();
        try { fn(); } catch {}
      }
      root.removeAttribute("data-bm-active");
    },
    { once: true }
  );
})();

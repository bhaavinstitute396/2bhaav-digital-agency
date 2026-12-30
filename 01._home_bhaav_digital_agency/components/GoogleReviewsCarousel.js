/**
 * Genuine Google Reviews Carousel for Bhaav Institute Digital Azadi
 * Source: https://maps.app.goo.gl/iawi2pcXh889oA7TA (verified 5.0 stars / 45 reviews)
 * Zero external dependencies, accessible keyboard + touch swipe controls,
 * Read More / Read Less without permanent truncation, and reduced-motion support.
 */

export const VERIFIED_GBP_REVIEWS = [
  {
    name: "Aarjoo Chauhan",
    rating: 5,
    date: "a week ago",
    text: "Bht hi ach institute hai kuch sikhne ko mila h mujhe yha se bahut ache teacher's hai yha pr house wife business man students sbko digital marketing sikhaaya jaata h",
  },
  {
    name: "Rakesh Paswan",
    rating: 5,
    date: "4 months ago",
    text: "Bhaav Institute has an amazing learning environment. The faculty is supportive, knowledgeable, and genuinely cares about students' growth. Classes are well structured and concepts are explained in a very simple way. Highly recommend Bhaav Institute to anyone looking for quality guidance.",
  },
  {
    name: "Jiya",
    rating: 5,
    date: "9 months ago",
    text: "I had an excellent experience learning digital marketing at Digital Azadi Bhaav Institute. The course is well-structured and covers important topics like SEO, PPC, content marketing, email marketing, and website building. The trainers explain every concept in a very clear and practical way. It helped me understand how digital platforms are used for business growth. I highly recommend this institute to anyone who wants to build a career in digital marketing.",
  },
  {
    name: "Parmesh Tyagi",
    rating: 5,
    date: "9 months ago",
    text: "Worth joining for learning Digital marketing in hindi and multiple source of income. पैसा वसूल learning centre. Best location and easily approachable. Friendly staff, teachers and atmosphere. One must join, learn, implement and earn.",
  },
  {
    name: "Dr Atul M Bhardwaj",
    rating: 5,
    date: "11 months ago",
    text: "One of the best digital coaching centres I’ve come across. The faculty is knowledgeable and supportive, and the digital teaching methods make learning interactive and easy to understand. Recorded lectures, regular tests, and timely feedback really help in improving performance. A great choice for serious students.",
  },
  {
    name: "Aryaman Garg",
    rating: 5,
    date: "9 months ago",
    text: "I had a great learning experience at Digital Azadi Bhaav Institute. The course is well-designed and easy to understand. The trainers are friendly and always ready to help students. It is a perfect place for beginners to start learning digital marketing skills.",
  },
  {
    name: "Mudita Sharma",
    rating: 5,
    date: "a year ago",
    text: "What an amazing course by Bhaav Institute (Digital Azaadi)!!\nTheir centre is very nice and gives you a proper environment to learn and grow. You don't have to worry about anything else, like device, course and all. They have sorted it for you. They have really made learning easy and accessible for all.",
  },
  {
    name: "Deepali Dabar",
    rating: 5,
    date: "11 months ago",
    text: "Very supportive trainers, practical learning, and friendly environment. Best institute to learn digital marketing. Highly recommended!",
  },
  {
    name: "Bhanu Pratap singh",
    rating: 5,
    date: "5 months ago",
    text: "I am so happy to learn digital marketing in this Institute there are good teachers to guide my about my future and supportive I am so happy it is the best Institute for digital marketing",
  },
  {
    name: "Nisha Gangwani",
    rating: 5,
    date: "9 months ago",
    text: "Very nice institute and our coach Savita Mam is the best teacher, Thank You Mam and God bless you always",
  },
  {
    name: "pooja",
    rating: 5,
    date: "3 months ago",
    text: "Main Pooja hoon aur Digital Aazadi Institute ki student hoon. Yahan mujhe digital skills seekhne aur apne confidence ko improve karne mein kaafi help mili. Learning environment bahut achha hai, highly recommended! 👍 …",
  },
  {
    name: "shweta gupta",
    rating: 5,
    date: "9 months ago",
    text: "BHAAV Institute...Best platform for business owners who want to grow their business skills through digital marketing.\nHighly recommended👍 …",
  },
];

const GOOGLE_G_SVG =
  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" class="shrink-0">' +
  '<path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>' +
  '<path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>' +
  '<path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>' +
  '<path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>' +
  "</svg>";

function starsMarkup(count) {
  const star =
    '<svg viewBox="0 0 20 20" width="15" height="15" fill="#F59E0B" aria-hidden="true">' +
    '<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 0 0-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 0 0-1.176 0l-3.367 2.447c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 0 0-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.957Z"/>' +
    "</svg>";
  return `<div class="inline-flex items-center gap-0.5" role="img" aria-label="Rated ${count} out of 5 stars">${star.repeat(count)}</div>`;
}

function getInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "G";
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function initGoogleReviewsCarousel() {
  const root = document.getElementById("google-reviews-carousel");
  if (!root || root.getAttribute("data-gr-ready") === "1") return;
  root.setAttribute("data-gr-ready", "1");

  const track = root.querySelector(".gr-track");
  const prevBtn = root.querySelector("[data-gr-prev]");
  const nextBtn = root.querySelector("[data-gr-next]");
  const dotsWrap = root.querySelector("[data-gr-dots]");
  const progressFill = root.querySelector("[data-gr-progress]");
  const statusEl = root.querySelector("[data-gr-status]");
  const viewport = root.querySelector(".gr-viewport");
  if (!track || !viewport) return;

  // Render all 12 verified review slides
  track.innerHTML = VERIFIED_GBP_REVIEWS.map((rev, idx) => {
    const needsExpand = rev.text.length > 175 || (rev.text.match(/\n/g) || []).length >= 2;
    const textId = `gr-review-text-${idx}`;
    return `
      <div class="gr-slide" role="group" aria-roledescription="slide" aria-label="Review ${idx + 1} of ${VERIFIED_GBP_REVIEWS.length}">
        <article class="gr-card">
          <div class="flex flex-col">
            <div class="flex items-center justify-between gap-2 pb-3 border-b border-outline-variant/60">
              <div class="flex items-center gap-2">
                ${starsMarkup(rev.rating)}
                <span class="font-body text-[12px] text-secondary-text">${escapeHtml(rev.date)}</span>
              </div>
              <span title="Google Review" class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-subtle border border-outline-variant/70">${GOOGLE_G_SVG}</span>
            </div>
            <div class="pt-3.5 flex flex-col">
              <p id="${textId}" class="gr-text ${needsExpand ? "is-clamped" : ""}">${escapeHtml(rev.text)}</p>
              ${
                needsExpand
                  ? `<button type="button" class="gr-read-btn" data-gr-toggle="${textId}" aria-expanded="false" aria-controls="${textId}"><span class="gr-read-label">Read More</span><svg class="gr-read-chevron" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>`
                  : ""
              }
            </div>
          </div>
          <div class="pt-3 border-t border-outline-variant/80 flex items-center gap-3">
            <div class="w-9 h-9 rounded-full bg-primary-container text-primary-navy font-label text-xs font-bold flex items-center justify-center shrink-0" aria-hidden="true">${escapeHtml(getInitials(rev.name))}</div>
            <div class="min-w-0">
              <p class="font-title text-title-md text-primary-navy truncate">${escapeHtml(rev.name)}</p>
              <p class="font-body text-[12px] text-secondary-text truncate">Google Review · Bhaav Institute Digital Azadi</p>
            </div>
          </div>
        </article>
      </div>
    `;
  }).join("");

  const slides = Array.from(track.querySelectorAll(".gr-slide"));
  const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  let currentPage = 0;
  let perView = 3;
  let pageCount = 4;
  let autoTimer = 0;
  let userPaused = false;
  let isVisible = true;

  function computeLayout() {
    const w = window.innerWidth;
    perView = w < 768 ? 1 : w < 1024 ? 2 : 3;
    pageCount = Math.max(1, Math.ceil(slides.length / perView));
    if (currentPage >= pageCount) currentPage = pageCount - 1;
  }

  function renderDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = Array.from({ length: pageCount })
      .map(
        (_, i) =>
          `<button type="button" class="gr-dot" data-gr-dot="${i}" aria-label="Show review group ${i + 1} of ${pageCount}" aria-current="${i === currentPage ? "true" : "false"}"></button>`,
      )
      .join("");
  }

  function updatePosition() {
    const firstSlide = slides[0];
    if (!firstSlide) return;
    const gap = 24;
    const slideW = firstSlide.getBoundingClientRect().width;
    const maxOffset = Math.max(0, (slides.length - perView) * (slideW + gap));
    const targetOffset = Math.min(currentPage * perView * (slideW + gap), maxOffset);
    track.style.transform = `translate3d(-${targetOffset}px, 0, 0)`;

    if (prevBtn) prevBtn.disabled = currentPage <= 0;
    if (nextBtn) nextBtn.disabled = currentPage >= pageCount - 1;

    if (dotsWrap) {
      dotsWrap.querySelectorAll(".gr-dot").forEach((dot, i) => {
        dot.setAttribute("aria-current", i === currentPage ? "true" : "false");
      });
    }
    if (progressFill) {
      progressFill.style.width = `${Math.round(((currentPage + 1) / pageCount) * 100)}%`;
    }
    if (statusEl) {
      statusEl.textContent = `${currentPage + 1} / ${pageCount}`;
    }
  }

  function stopAuto() {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = 0;
    }
  }

  function startAuto() {
    stopAuto();
    if (userPaused || mqReduce.matches || !isVisible || pageCount <= 1) return;
    autoTimer = window.setInterval(() => {
      if (userPaused || !isVisible || document.visibilityState === "hidden") return;
      currentPage = (currentPage + 1) % pageCount;
      updatePosition();
    }, 6500);
  }

  function pauseByUser() {
    userPaused = true;
    stopAuto();
  }

  function goToPage(idx, fromUser = true) {
    if (fromUser) pauseByUser();
    currentPage = Math.max(0, Math.min(pageCount - 1, idx));
    updatePosition();
  }

  // Read More / Read Less toggle
  track.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-gr-toggle]");
    if (!btn) return;
    pauseByUser();
    const targetId = btn.getAttribute("data-gr-toggle");
    const p = document.getElementById(targetId);
    if (!p) return;
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const labelEl = btn.querySelector(".gr-read-label");
    if (expanded) {
      p.classList.add("is-clamped");
      btn.setAttribute("aria-expanded", "false");
      if (labelEl) labelEl.textContent = "Read More";
      else btn.textContent = "Read More";
    } else {
      p.classList.remove("is-clamped");
      btn.setAttribute("aria-expanded", "true");
      if (labelEl) labelEl.textContent = "Read Less";
      else btn.textContent = "Read Less";
    }
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToPage(currentPage - 1, true);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToPage(currentPage + 1, true);
    });
  }
  if (dotsWrap) {
    dotsWrap.addEventListener("click", (ev) => {
      const dot = ev.target.closest("[data-gr-dot]");
      if (!dot) return;
      goToPage(parseInt(dot.getAttribute("data-gr-dot"), 10) || 0, true);
    });
  }

  // Keyboard arrow support
  root.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowRight") {
      ev.preventDefault();
      goToPage(currentPage + 1, true);
    } else if (ev.key === "ArrowLeft") {
      ev.preventDefault();
      goToPage(currentPage - 1, true);
    }
  });

  // Touch & pointer swipe support on mobile/tablet
  let touchStartX = 0;
  let touchStartY = 0;
  let swiping = false;
  viewport.addEventListener(
    "touchstart",
    (ev) => {
      if (!ev.touches.length) return;
      touchStartX = ev.touches[0].clientX;
      touchStartY = ev.touches[0].clientY;
      swiping = true;
      pauseByUser();
    },
    { passive: true },
  );
  viewport.addEventListener(
    "touchend",
    (ev) => {
      if (!swiping || !ev.changedTouches.length) return;
      swiping = false;
      const dx = ev.changedTouches[0].clientX - touchStartX;
      const dy = ev.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) goToPage(currentPage + 1, true);
        else goToPage(currentPage - 1, true);
      }
    },
    { passive: true },
  );

  // Pause gentle auto-advance on hover/focus
  root.addEventListener("mouseenter", stopAuto, { passive: true });
  root.addEventListener("mouseleave", () => {
    if (!userPaused) startAuto();
  }, { passive: true });
  root.addEventListener("focusin", stopAuto);

  const io =
    typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          isVisible = !!entry.isIntersecting;
          if (isVisible) startAuto();
          else stopAuto();
        }, { threshold: 0.2 })
      : null;
  if (io) io.observe(root);

  let resizeTimer = 0;
  const onResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      const oldCount = pageCount;
      computeLayout();
      if (pageCount !== oldCount) renderDots();
      updatePosition();
    }, 80);
  };
  window.addEventListener("resize", onResize, { passive: true });

  window.addEventListener("pagehide", () => {
    stopAuto();
    if (io) io.disconnect();
  });

  computeLayout();
  renderDots();
  updatePosition();
  startAuto();
}

function scheduleGoogleReviewsCarousel() {
  const root = document.getElementById("google-reviews-carousel");
  if (!root || root.getAttribute("data-gr-ready") === "1") return;

  const boot = () => initGoogleReviewsCarousel();

  if (typeof IntersectionObserver !== "undefined") {
    const preObs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          preObs.disconnect();
          boot();
        }
      },
      { rootMargin: "650px 0px" },
    );
    preObs.observe(root);
    root.addEventListener("pointerdown", () => { preObs.disconnect(); boot(); }, { once: true, passive: true });
    root.addEventListener("focusin", () => { preObs.disconnect(); boot(); }, { once: true });
    window.addEventListener(
      "load",
      () => {
        window.setTimeout(() => {
          if (root.getAttribute("data-gr-ready") !== "1") {
            preObs.disconnect();
            boot();
          }
        }, 3200);
      },
      { once: true },
    );
  } else {
    boot();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", scheduleGoogleReviewsCarousel, { once: true });
} else {
  scheduleGoogleReviewsCarousel();
}

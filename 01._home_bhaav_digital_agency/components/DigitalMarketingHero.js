import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import htm from 'htm';
import { DIGITAL_MARKETING_SERVICES } from './digitalMarketingData.js';
import { DYNAMIC_CONTENT_VARIANTS } from './motionVariants.js';
import FloatingServiceCards from './FloatingServiceCards.js';

const html = htm.bind(React.createElement);
const ROTATION_INTERVAL_MS = 2750;

export default function DigitalMarketingHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCompactViewport, setIsCompactViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const updateViewport = () => setIsCompactViewport(mediaQuery.matches);
    updateViewport();

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', updateViewport);
      return () => mediaQuery.removeEventListener('change', updateViewport);
    }
    mediaQuery.addListener(updateViewport);
    return () => mediaQuery.removeListener(updateViewport);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DIGITAL_MARKETING_SERVICES.length);
    }, ROTATION_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  const handleSelectIndex = useCallback((index) => {
    setActiveIndex(index);
  }, []);

  const activeService = DIGITAL_MARKETING_SERVICES[activeIndex];

  return html`
    <section
      id="digital-marketing-hero"
      aria-labelledby="digital-expertise-heading"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-28 text-white"
      style=${{
        background:
          'radial-gradient(circle at 18% 22%, rgba(8, 127, 229, 0.28) 0%, transparent 48%), radial-gradient(circle at 84% 78%, rgba(0, 184, 230, 0.18) 0%, transparent 46%), linear-gradient(145deg, #050738 0%, #080B63 52%, #0B194D 100%)'
      }}
    >
      <!-- Ambient Blurred Gradient Orbs -->
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#0047B8]/35 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-0 w-72 h-72 sm:w-[26rem] sm:h-[26rem] rounded-full bg-[#00B8E6]/20 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/3 -translate-y-1/2 w-60 h-60 rounded-full bg-[#FF5A1F]/12 blur-[95px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        <!-- LEFT COLUMN: 6 Layered Floating Pastel Glassmorphism Service Cards -->
        <div className="lg:col-span-6 flex flex-col items-center justify-center px-4 sm:px-8">
          <${FloatingServiceCards}
            services=${DIGITAL_MARKETING_SERVICES}
            activeIndex=${activeIndex}
            onSelectIndex=${handleSelectIndex}
            isCompactViewport=${isCompactViewport}
          />

          <!-- Interactive Card Selector Dots -->
          <div
            className="mt-6 flex items-center gap-1"
            role="tablist"
            aria-label="Select featured digital marketing platform card"
          >
            ${DIGITAL_MARKETING_SERVICES.map((service, index) => {
              const selected = index === activeIndex;
              return html`
                <button
                  key=${service.id}
                  type="button"
                  role="tab"
                  aria-selected=${selected}
                  aria-label=${`Show ${service.title}`}
                  onClick=${() => handleSelectIndex(index)}
                  className="min-w-[28px] min-h-[28px] flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8E6]"
                >
                  <span
                    aria-hidden="true"
                    className=${`block h-2 rounded-full transition-all duration-300 ${
                      selected
                        ? 'w-7 bg-[#00B8E6]'
                        : 'w-2 bg-white/35 hover:bg-white/65'
                    }`}
                  />
                </button>
              `;
            })}
          </div>
        </div>

        <!-- RIGHT COLUMN: Static Expertise Intro + Synchronized Active Service Content -->
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#00B8E6]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold tracking-widest uppercase text-[#8BE8FF]">
              DIGITAL EXPERTISE
            </span>
          </div>

          <h2
            id="digital-expertise-heading"
            className="font-headline text-[1.9rem] sm:text-[2.45rem] lg:text-[2.85rem] font-bold leading-[1.12] tracking-tight text-white text-balance"
          >
            Digital Marketing Tools and Platforms We Work With.
          </h2>

          <p className="font-body text-body-lg text-white/80 max-w-xl text-pretty">
            We combine powerful digital marketing platforms, intelligent tools and data-driven strategies to help businesses build visibility, generate qualified leads and achieve measurable growth.
          </p>

          <!-- Synchronized Dynamic Card Panel -->
          <div
            aria-live="polite"
            className="rounded-2xl bg-white/[0.08] border border-white/15 backdrop-blur-xl p-5 sm:p-6 min-h-[195px] flex flex-col justify-between shadow-[0_16px_40px_-14px_rgba(0,0,0,0.45)]"
          >
            <${AnimatePresence} mode="wait">
              <${motion.div}
                key=${activeService.id}
                variants=${reduceMotion ? undefined : DYNAMIC_CONTENT_VARIANTS}
                initial=${reduceMotion ? false : 'initial'}
                animate=${reduceMotion ? undefined : 'animate'}
                exit=${reduceMotion ? undefined : 'exit'}
                className="flex flex-col gap-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      style=${{ backgroundColor: activeService.accentBg }}
                      className="w-8 h-8 rounded-lg text-white flex items-center justify-center shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        ${activeService.icon}
                      </span>
                    </span>
                    <h3
                      data-dynamic-service-title
                      className="font-headline text-xl sm:text-2xl font-bold text-white"
                    >
                      ${activeService.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#8BE8FF] shrink-0">
                    ${activeService.number} / 06
                  </span>
                </div>

                <p
                  data-dynamic-service-desc
                  className="font-body text-body-md text-white/85 leading-relaxed"
                >
                  ${activeService.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  ${activeService.platforms.map(
                    (platform) => html`
                      <span
                        key=${platform}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/12 border border-white/20 font-label text-xs text-white"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00B8E6]" aria-hidden="true" />
                        ${platform}
                      </span>
                    `
                  )}
                </div>
              </${motion.div}>
            </${AnimatePresence}>
          </div>

          <!-- Primary CTA -->
          <div className="pt-1">
            <a
              href="../03._services_bhaav_digital_agency/code.html#digital-marketing"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#0061B8] hover:bg-[#00B8E6] hover:text-[#080B63] text-white font-label text-label-lg font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B63]"
            >
              <span>Explore Our Services</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

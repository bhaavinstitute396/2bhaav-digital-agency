import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import htm from 'htm';
import { INDUSTRIES_DATA } from './digitalMarketingData.js?v=20261226-5';
import {
  ACCORDION_BODY_VARIANTS,
  INDUSTRY_IMAGE_VARIANTS
} from './motionVariants.js?v=20261226-5';

const html = htm.bind(React.createElement);

export default function IndustriesAccordion() {
  const [openId, setOpenId] = useState(INDUSTRIES_DATA[0].id);
  const [previewId, setPreviewId] = useState(INDUSTRIES_DATA[0].id);
  const reduceMotion = useReducedMotion();

  const handleToggle = useCallback((id) => {
    setOpenId((currentOpenId) => {
      const nextOpenId = currentOpenId === id ? null : id;
      if (nextOpenId !== null) {
        setPreviewId(nextOpenId);
      }
      return nextOpenId;
    });
  }, []);

  const activeVisual =
    INDUSTRIES_DATA.find((item) => item.id === (openId || previewId)) ||
    INDUSTRIES_DATA[0];

  return html`
    <section
      id="industries-we-help-grow"
      aria-labelledby="industries-heading"
      className="bg-surface py-section-md lg:py-section-lg border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
        <!-- Section Heading -->
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-10 lg:mb-14">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-md text-primary">
              Sector-Specific Strategy
            </span>
            <h2
              id="industries-heading"
              className="font-headline text-display-md-mobile lg:text-display-md text-primary-navy text-balance"
            >
              Industries We Help Grow
            </h2>
            <p className="font-body text-body-lg text-secondary-text text-pretty">
              Tailored digital strategies designed around the unique challenges and opportunities of every industry.
            </p>
          </div>
          <a
            href="../07._contact_us_bhaav_digital_agency/code.html#enquiry-form"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-primary-navy shrink-0"
          >
            <span>Discuss Your Industry</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>

        <!-- Accordion + Synchronized Right Visual -->
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <!-- Left: 6 Industry Accordion Items -->
          <div
            className="lg:col-span-6 flex flex-col gap-3"
            role="region"
            aria-label="Industries Accordion"
          >
            ${INDUSTRIES_DATA.map((industry, idx) => {
              const isOpen = openId === industry.id;
              const panelId = `industry-panel-${industry.id}`;
              const triggerId = `industry-trigger-${industry.id}`;

              return html`
                <div
                  key=${industry.id}
                  data-industry-item=${industry.id}
                  data-expanded=${isOpen ? 'true' : 'false'}
                  className=${`rounded-xl border transition-colors duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-surface border-primary shadow-[0_12px_30px_-14px_rgba(0,71,184,0.22)]'
                      : 'bg-surface border-outline-variant hover:border-primary/50'
                  }`}
                >
                  <h3>
                    <button
                      id=${triggerId}
                      type="button"
                      aria-expanded=${isOpen}
                      aria-controls=${panelId}
                      onClick=${() => handleToggle(industry.id)}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className=${`font-mono text-xs font-semibold px-2.5 py-1 rounded-md shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-primary text-white'
                              : 'bg-primary-container text-primary'
                          }`}
                        >
                          0${idx + 1}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-headline text-lg sm:text-xl font-semibold text-primary-navy">
                            ${industry.title}
                          </span>
                          <span className="block font-label text-xs text-secondary-text">
                            ${industry.tag}
                          </span>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className=${`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-primary text-white'
                            : 'bg-surface-subtle text-primary-navy border border-outline-variant'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          ${isOpen ? 'remove' : 'add'}
                        </span>
                      </span>
                    </button>
                  </h3>

                  <${AnimatePresence} initial=${false}>
                    ${isOpen &&
                    html`
                      <${motion.div}
                        id=${panelId}
                        role="region"
                        aria-labelledby=${triggerId}
                        key="content"
                        initial=${reduceMotion ? false : 'collapsed'}
                        animate="expanded"
                        exit=${reduceMotion ? undefined : 'collapsed'}
                        variants=${reduceMotion ? undefined : ACCORDION_BODY_VARIANTS}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-0 border-t border-outline-variant/60">
                          <p className="font-body text-body-md text-secondary-text pt-4 leading-relaxed">
                            ${industry.description}
                          </p>
                          <!-- Compact inline image preview on mobile/tablet below lg -->
                          <div className="mt-4 lg:hidden rounded-lg overflow-hidden border border-outline-variant aspect-[16/10] bg-surface-subtle">
                            <img
                              src=${industry.image}
                              alt=${industry.alt}
                              width="1248"
                              height="832"
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                      </${motion.div}>
                    `}
                  </${AnimatePresence}>
                </div>
              `;
            })}
          </div>

          <!-- Right: Animated Industry Visual Preview (Desktop lg+) -->
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <div className="rounded-2xl overflow-hidden bg-surface border border-outline-variant shadow-[0_22px_50px_-18px_rgba(8,11,99,0.2)] p-3">
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[#080B63]">
                <${AnimatePresence} mode="wait">
                  <${motion.div}
                    key=${activeVisual.id}
                    variants=${reduceMotion ? undefined : INDUSTRY_IMAGE_VARIANTS}
                    initial=${reduceMotion ? false : 'initial'}
                    animate=${reduceMotion ? undefined : 'animate'}
                    exit=${reduceMotion ? undefined : 'exit'}
                    className="w-full h-full relative"
                  >
                    <img
                      src=${activeVisual.image}
                      alt=${activeVisual.alt}
                      width="1248"
                      height="832"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080B63]/90 via-[#080B63]/45 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4 text-white">
                      <div>
                        <span className="inline-block font-mono text-[11px] uppercase tracking-wider text-[#8BE8FF]">
                          ${activeVisual.tag}
                        </span>
                        <h3 className="font-headline text-2xl font-bold mt-0.5">
                          ${activeVisual.title}
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 backdrop-blur-md font-label text-xs text-white shrink-0">
                        ${openId ? 'Active Sector' : 'Selected Preview'}
                      </span>
                    </div>
                  </${motion.div}>
                </${AnimatePresence}>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

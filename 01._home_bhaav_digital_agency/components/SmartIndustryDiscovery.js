import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import htm from 'htm';
import { SMART_INDUSTRIES_CONFIG } from './industriesDiscoveryData.js';

const html = htm.bind(React.createElement);

function resolveInitialIndustryId() {
  if (typeof window === 'undefined') return SMART_INDUSTRIES_CONFIG[0].id;
  try {
    const params = new URLSearchParams(window.location.search);
    const paramId = params.get('industry');
    if (
      paramId &&
      SMART_INDUSTRIES_CONFIG.some((item) => item.id === paramId)
    ) {
      return paramId;
    }
  } catch {
    // Fallback to first industry on malformed query string
  }
  return SMART_INDUSTRIES_CONFIG[0].id;
}

export default function SmartIndustryDiscovery() {
  const [selectedId, setSelectedId] = useState(resolveInitialIndustryId);
  const [checkedServices, setCheckedServices] = useState([]);
  const reduceMotion = useReducedMotion();

  const selectedIndustry = useMemo(
    () =>
      SMART_INDUSTRIES_CONFIG.find((item) => item.id === selectedId) ||
      SMART_INDUSTRIES_CONFIG[0],
    [selectedId]
  );

  // Listen to custom industry selection events fired by the Header Mega-Menu
  useEffect(() => {
    const handleExternalSelect = (event) => {
      const nextId = event?.detail?.industryId;
      if (
        nextId &&
        SMART_INDUSTRIES_CONFIG.some((item) => item.id === nextId)
      ) {
        setSelectedId(nextId);
        setCheckedServices([]);
      }
    };

    window.addEventListener('bhaav:select-industry', handleExternalSelect);
    return () =>
      window.removeEventListener('bhaav:select-industry', handleExternalSelect);
  }, []);

  const handleSelectIndustry = useCallback((id) => {
    setSelectedId(id);
    setCheckedServices([]);
  }, []);

  const toggleServiceChoice = useCallback((serviceName) => {
    setCheckedServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
  }, []);

  const enquiryUrl = useMemo(() => {
    const params = new URLSearchParams();
    params.set('industry', selectedIndustry.id);
    if (checkedServices.length > 0) {
      params.set('services', checkedServices.join(','));
    }
    return `../07._contact_us_bhaav_digital_agency/code.html?${params.toString()}#enquiry-form`;
  }, [selectedIndustry.id, checkedServices]);

  return html`
    <section
      id="smart-industry-discovery"
      aria-labelledby="smart-industry-heading"
      className="bg-surface-subtle py-section-md lg:py-section-lg border-b border-outline-variant scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
        <!-- Section Header -->
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-10 lg:mb-12">
          <div className="flex flex-col gap-gutter-xs max-w-3xl">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">
              Industry-Based Service Discovery
            </span>
            <h2
              id="smart-industry-heading"
              className="font-headline text-display-md-mobile lg:text-display-md text-primary-navy text-balance"
            >
              Digital Solutions Built Around Your Industry
            </h2>
            <p className="font-body text-body-lg text-secondary-text text-pretty">
              Every industry has different challenges. Discover digital solutions designed around your business goals.
            </p>
          </div>
          <a
            href=${enquiryUrl}
            className="bm-ihb bm-ihb--compact relative inline-flex items-center justify-center overflow-hidden rounded-full px-5 py-2.5 bg-surface-subtle text-primary-navy border border-outline font-label text-label-lg shrink-0"
          >
            <span className="bm-ihb-base relative z-10 inline-flex items-center gap-2.5">
              <span className="bm-ihb-dot w-2.5 h-2.5 rounded-full bg-primary shrink-0" aria-hidden="true"></span>
              <span className="bm-ihb-text">Discuss Your Project</span>
            </span>
            <span className="bm-ihb-hover absolute inset-0 z-10 flex items-center justify-center gap-2 opacity-0 pointer-events-none text-white" aria-hidden="true">
              <span>Discuss Your Project</span>
              <svg className="bm-ihb-arrow shrink-0" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </span>
          </a>
        </div>

        <!-- OrangeMantra-Inspired Split Discovery Shell -->
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <!-- Left Column: 10 Selectable Industry Cards -->
          <div
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5"
            role="tablist"
            aria-label="Select your industry"
          >
            ${SMART_INDUSTRIES_CONFIG.map((industry) => {
              const isSelected = industry.id === selectedIndustry.id;
              return html`
                <button
                  key=${industry.id}
                  type="button"
                  role="tab"
                  data-industry-tab=${industry.id}
                  aria-selected=${isSelected}
                  onClick=${() => handleSelectIndustry(industry.id)}
                  className=${`group w-full text-left rounded-xl border p-3 sm:p-3.5 flex items-center justify-between gap-3 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'bg-primary text-white border-primary shadow-[0_14px_32px_-14px_rgba(0,71,184,0.55)] -translate-y-0.5'
                      : 'bg-surface text-on-surface border-outline-variant hover:border-primary/60 hover:-translate-y-0.5 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className=${`w-12 h-12 rounded-lg overflow-hidden shrink-0 border ${
                        isSelected ? 'border-white/30' : 'border-outline-variant'
                      }`}
                    >
                      <img
                        src=${industry.image}
                        alt=${industry.alt}
                        width="48"
                        height="48"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className=${`font-mono text-[10px] font-semibold ${
                            isSelected ? 'text-[#8BE8FF]' : 'text-primary'
                          }`}
                        >
                          ${industry.number}
                        </span>
                        <span className="font-headline text-sm sm:text-[15px] font-bold truncate">
                          ${industry.name}
                        </span>
                      </div>
                      <p
                        className=${`font-body text-xs truncate mt-0.5 ${
                          isSelected ? 'text-white/85' : 'text-secondary-text'
                        }`}
                      >
                        ${industry.shortPreview}
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className=${`material-symbols-outlined text-[18px] shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? 'text-white translate-x-0.5'
                        : 'text-secondary-text group-hover:text-primary group-hover:translate-x-0.5'
                    }`}
                  >
                    arrow_forward
                  </span>
                </button>
              `;
            })}
          </div>

          <!-- Right Column: Animated Dynamic Industry Experience Panel -->
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div
              role="tabpanel"
              aria-live="polite"
              aria-label=${`${selectedIndustry.name} recommended solutions`}
              className="rounded-2xl bg-surface border border-outline-variant shadow-[0_22px_52px_-20px_rgba(8,11,99,0.16)] overflow-hidden"
            >
              <${AnimatePresence} mode="wait">
                <${motion.div}
                  key=${selectedIndustry.id}
                  initial=${reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate=${reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  exit=${reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition=${{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <!-- Banner Image -->
                  <div className="relative h-52 sm:h-64 lg:h-72 overflow-hidden bg-primary-navy border-b border-outline-variant">
                    <${motion.img}
                      key=${selectedIndustry.image}
                      src=${selectedIndustry.image}
                      alt=${selectedIndustry.alt}
                      width="1248"
                      height="832"
                      loading="lazy"
                      decoding="async"
                      initial=${reduceMotion ? false : { scale: 1.05, opacity: 0.85 }}
                      animate=${reduceMotion ? undefined : { scale: 1, opacity: 1 }}
                      transition=${{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080B63]/90 via-[#080B63]/35 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-wrap items-end justify-between gap-3 text-white">
                      <div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 border border-white/25 backdrop-blur-md font-mono text-[11px] uppercase tracking-wider text-[#8BE8FF]">
                          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                            ${selectedIndustry.icon}
                          </span>
                          ${selectedIndustry.number} · ${selectedIndustry.shortTag}
                        </span>
                        <h3
                          data-discovery-heading
                          className="font-headline text-2xl sm:text-3xl font-bold mt-2"
                        >
                          ${selectedIndustry.heading}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <!-- Dynamic Details + Matched Services + Genuine Projects + CTA -->
                  <div className="p-5 sm:p-7 lg:p-8 flex flex-col gap-6">
                    <p
                      data-discovery-description
                      className="font-body text-body-md sm:text-body-lg text-secondary-text leading-relaxed"
                    >
                      ${selectedIndustry.description}
                    </p>

                    <!-- Matched Digital & Tech Services (Optional quick-select before Enquiry) -->
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-label text-label-md text-primary-navy uppercase tracking-wide">
                          Recommended Solutions for ${selectedIndustry.name}
                        </span>
                        <span className="font-body text-xs text-secondary-text">
                          Click services to include them in your project enquiry
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        ${selectedIndustry.services.map((service) => {
                          const isChecked = checkedServices.includes(service);
                          return html`
                            <button
                              key=${service}
                              type="button"
                              aria-pressed=${isChecked}
                              onClick=${() => toggleServiceChoice(service)}
                              className=${`rounded-lg border px-3.5 py-2.5 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                                isChecked
                                  ? 'bg-primary-container border-primary text-primary-navy'
                                  : 'bg-surface-subtle border-outline-variant text-on-surface hover:border-primary/50'
                              }`}
                            >
                              <span className="flex items-center gap-2.5 min-w-0">
                                <span
                                  className=${`material-symbols-outlined text-[18px] shrink-0 ${
                                    isChecked ? 'text-primary' : 'text-bright-blue'
                                  }`}
                                  aria-hidden="true"
                                >
                                  ${isChecked ? 'check_box' : 'check_circle'}
                                </span>
                                <span className="font-label text-sm font-medium truncate">
                                  ${service}
                                </span>
                              </span>
                            </button>
                          `;
                        })}
                      </div>
                    </div>

                    <!-- Verified Portfolio Projects (Only Rendered When Genuine Projects Exist) -->
                    ${selectedIndustry.verifiedProjects.length > 0 &&
                    html`
                      <div
                        data-verified-projects
                        className="pt-4 border-t border-outline-variant flex flex-col gap-3"
                      >
                        <span className="font-label text-label-md text-primary-navy uppercase tracking-wide">
                          Verified Bhaav Portfolio in This Sector
                        </span>
                        <div
                          className=${`grid gap-3 ${
                            selectedIndustry.verifiedProjects.length > 1
                              ? 'grid-cols-1 sm:grid-cols-2'
                              : 'grid-cols-1'
                          }`}
                        >
                          ${selectedIndustry.verifiedProjects.map(
                            (project) => html`
                              <a
                                key=${project.id}
                                href=${project.href}
                                className="group rounded-xl border border-outline-variant bg-surface-subtle hover:border-primary p-3 flex items-center gap-3.5 transition-colors"
                              >
                                <img
                                  src=${project.image}
                                  alt=${project.name}
                                  loading="lazy"
                                  className="w-20 h-16 rounded-lg object-cover border border-outline-variant shrink-0"
                                />
                                <div className="min-w-0 flex-1">
                                  <span className="font-mono text-[10px] uppercase text-primary font-semibold">
                                    ${project.category}
                                  </span>
                                  <h4 className="font-headline text-sm font-bold text-primary-navy group-hover:text-primary truncate">
                                    ${project.name}
                                  </h4>
                                  <p className="font-body text-xs text-secondary-text line-clamp-2">
                                    ${project.description}
                                  </p>
                                </div>
                              </a>
                            `
                          )}
                        </div>
                      </div>
                    `}

                    <!-- Bottom CTA Bar -->
                    <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href=${enquiryUrl}
                          data-discuss-project-cta
                          className="bm-ihb relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3 bg-surface-subtle text-primary-navy border border-outline font-label text-label-lg font-semibold"
                        >
                          <span className="bm-ihb-base relative z-10 inline-flex items-center gap-2.5">
                            <span className="bm-ihb-dot w-2.5 h-2.5 rounded-full bg-primary shrink-0" aria-hidden="true"></span>
                            <span className="bm-ihb-text">Discuss Your Project</span>
                          </span>
                          <span className="bm-ihb-hover absolute inset-0 z-10 flex items-center justify-center gap-2 opacity-0 pointer-events-none text-white" aria-hidden="true">
                            <span>Discuss Your Project</span>
                            <svg className="bm-ihb-arrow shrink-0" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                          </span>
                        </a>
                        <a
                          href="../03._services_bhaav_digital_agency/code.html"
                          className="bm-ihb bm-ihb--compact relative inline-flex items-center justify-center overflow-hidden rounded-full px-5 py-2.5 bg-surface text-primary-navy border border-outline font-label text-label-md"
                        >
                          <span className="bm-ihb-base relative z-10 inline-flex items-center gap-2">
                            <span className="bm-ihb-dot w-2.5 h-2.5 rounded-full bg-primary shrink-0" aria-hidden="true"></span>
                            <span className="bm-ihb-text">Explore All Services</span>
                          </span>
                          <span className="bm-ihb-hover absolute inset-0 z-10 flex items-center justify-center gap-2 opacity-0 pointer-events-none text-white" aria-hidden="true">
                            <span>Explore All Services</span>
                            <svg className="bm-ihb-arrow shrink-0" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                          </span>
                        </a>
                      </div>
                      <span className="font-mono text-xs text-secondary-text">
                        ${checkedServices.length > 0
                          ? `${checkedServices.length} service${checkedServices.length > 1 ? 's' : ''} preselected`
                          : `${selectedIndustry.services.length} matched solutions`}
                      </span>
                    </div>
                  </div>
                </${motion.div}>
              </${AnimatePresence}>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

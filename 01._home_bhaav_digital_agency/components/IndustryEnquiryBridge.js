import { SMART_INDUSTRIES_CONFIG } from './industriesDiscoveryData.js';

/**
 * Enhances the existing Project Enquiry Form on ContactUs.html (#enquiry-form)
 * to support ?industry=<id>&services=... preselection while preserving all
 * existing inputs, HTML5 validation, and contact details without fabricating
 * backend submission responses.
 */
(function initIndustryEnquiryBridge() {
  const form = document.querySelector('#enquiry-form form');
  const industrySelect = document.getElementById('enquiry-industry');
  const servicesContainer = document.getElementById('enquiry-industry-services');
  const servicesHelper = document.getElementById('enquiry-services-helper');
  const serviceCategorySelect = document.getElementById('enquiry-service-category');
  const contactMethodSelect = document.getElementById('enquiry-contact-method');
  const bannerNotice = document.getElementById('enquiry-prefill-banner');
  const bannerPrefixEl = bannerNotice ? bannerNotice.querySelector('[data-prefill-prefix]') : null;
  const summaryBox = document.getElementById('enquiry-compiled-summary');

  const SERVICE_PROFILES = {
    seo: {
      label: 'SEO & GEO Services Delhi',
      category: 'Digital Marketing (SEO, GEO, Ads, Social Media)',
      services: [
        'Technical SEO Audit & Fixes',
        'Local SEO & Google Business Profile',
        'Generative Engine Optimization (GEO)',
        'Commercial Keyword & Content Strategy'
      ]
    },
    website: {
      label: 'Website & Web App Development',
      category: 'Website & Application Development',
      services: [
        'Business Website Development',
        'High-Converting Landing Page',
        'Website Redesign & Speed Upgrade',
        'WordPress, Strapi or Custom Web App'
      ]
    },
    ecommerce: {
      label: 'E-commerce Development (Shopify & WooCommerce)',
      category: 'E-commerce Development (Shopify & WooCommerce)',
      services: [
        'E-commerce Platform Development',
        'Shopify Storefront & Checkout Setup',
        'WooCommerce & WordPress Storefront',
        'E-commerce Platform or Cloud Migration'
      ]
    },
    ads: {
      label: 'Google & Meta Ads Lead Generation',
      category: 'Digital Marketing (SEO, GEO, Ads, Social Media)',
      services: [
        'Google Search & Call Ads',
        'Meta (Facebook & Instagram) Ads',
        'YouTube Video & Remarketing',
        'Tracking Readiness & Landing Page Alignment'
      ]
    },
    ai: {
      label: 'AI & WhatsApp Business Automation',
      category: 'AI & Business Automation (WhatsApp API, AI Calling)',
      services: [
        'WhatsApp Business API Integration',
        'AI Calling Agent Workflows',
        'AI Lead Qualification Chatbots',
        'CRM & Lead Workflow Automation'
      ]
    },
    smm: {
      label: 'Social Media Marketing & Reels',
      category: 'Digital Marketing (SEO, GEO, Ads, Social Media)',
      services: [
        'Monthly Social Media Management',
        'Instagram Reels & Studio Video Shoots',
        'Graphic Carousels & Brand Creatives',
        'LinkedIn B2B Brand Positioning'
      ]
    }
  };

  if (!form || !industrySelect || !servicesContainer) return;

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function sanitizeControlChars(str) {
    return String(str == null ? '' : str)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .trim();
  }

  function validateEmailValue(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function validatePhoneValue(value) {
    const digits = value.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15 && /^[+\d\s().-]+$/.test(value);
  }

  let errorBanner = document.getElementById('enquiry-form-error');
  if (!errorBanner) {
    errorBanner = document.createElement('div');
    errorBanner.id = 'enquiry-form-error';
    errorBanner.setAttribute('role', 'alert');
    errorBanner.setAttribute('hidden', '');
    errorBanner.className =
      'hidden sm:col-span-2 rounded border border-error bg-error-container text-on-error-container px-gutter-md py-3 font-body text-body-sm font-medium';
    form.insertBefore(errorBanner, form.firstChild);
  }

  // Populate 10 configurable industries + Other
  SMART_INDUSTRIES_CONFIG.forEach((ind) => {
    const opt = document.createElement('option');
    opt.value = ind.id;
    opt.textContent = ind.name;
    industrySelect.appendChild(opt);
  });
  const otherOpt = document.createElement('option');
  otherOpt.value = 'other';
  otherOpt.textContent = 'Other / Multi-Sector Business';
  industrySelect.appendChild(otherOpt);

  const GENERAL_SERVICES = [
    'Business Website Development',
    'Digital Marketing (SEO & Ads)',
    'Creative Design & Branding',
    'Video Production / Podcast Studio',
    'AI & WhatsApp Automation',
    'GST & Business Compliance'
  ];

  function renderChecklistServices(serviceList, precheckedList = [], helperText = 'Select the services you require:') {
    const normalizedPrechecked = new Set(
      precheckedList.map((s) => s.trim().toLowerCase())
    );

    if (servicesHelper) {
      servicesHelper.textContent = helperText;
    }

    servicesContainer.innerHTML = serviceList
      .map((serviceName, idx) => {
        const isChecked =
          normalizedPrechecked.has(serviceName.toLowerCase()) ||
          (precheckedList.length === 0 && idx === 0);
        const safeId = `req-service-${idx}`;
        return `
          <label for="${safeId}" class="flex items-center gap-2.5 rounded-md border px-3 py-2.5 cursor-pointer transition-colors ${isChecked
            ? 'border-primary bg-primary-container text-primary-navy'
            : 'border-outline bg-surface-subtle text-on-surface hover:border-primary/60'
          }">
            <input
              id="${safeId}"
              type="checkbox"
              name="requiredServices"
              value="${escapeHtml(serviceName)}"
              ${isChecked ? 'checked' : ''}
              class="rounded border-outline text-primary focus:ring-primary"
            >
            <span class="font-body text-body-sm font-medium">${escapeHtml(serviceName)}</span>
          </label>
        `;
      })
      .join('');

    servicesContainer
      .querySelectorAll('input[type="checkbox"]')
      .forEach((checkbox) => {
        checkbox.addEventListener('change', () => {
          const parent = checkbox.closest('label');
          if (!parent) return;
          if (checkbox.checked) {
            parent.className =
              'flex items-center gap-2.5 rounded-md border px-3 py-2.5 cursor-pointer transition-colors border-primary bg-primary-container text-primary-navy';
          } else {
            parent.className =
              'flex items-center gap-2.5 rounded-md border px-3 py-2.5 cursor-pointer transition-colors border-outline bg-surface-subtle text-on-surface hover:border-primary/60';
          }
        });
      });
  }

  function renderMatchedServices(industryId, precheckedList = []) {
    const industry = SMART_INDUSTRIES_CONFIG.find((item) => item.id === industryId);
    const serviceList = industry ? industry.services : GENERAL_SERVICES;
    const helper = industry
      ? `Recommended solutions for ${industry.name} (select all that apply):`
      : 'Select the services you require:';

    if (!industry && precheckedList.length === 0) {
      renderChecklistServices(serviceList, ['__none__'], helper);
    } else {
      renderChecklistServices(serviceList, precheckedList, helper);
    }

    if (industry && serviceCategorySelect && industry.primaryServiceCategory) {
      const matchingOpt = Array.from(serviceCategorySelect.options).find(
        (opt) => opt.text.trim() === industry.primaryServiceCategory
      );
      if (matchingOpt) {
        serviceCategorySelect.value = matchingOpt.value || matchingOpt.text;
      }
    }
  }

  // Parse URL params (?industry=...&services=... OR ?service=...)
  const params = new URLSearchParams(window.location.search);
  const urlIndustry = params.get('industry');
  const urlServiceKey = (params.get('service') || '').trim().toLowerCase();
  const urlServices = params.get('services')
    ? params.get('services').split(',').filter(Boolean)
    : [];

  const matchedUrlIndustry = SMART_INDUSTRIES_CONFIG.find(
    (item) => item.id === urlIndustry
  );
  const matchedServiceProfile = SERVICE_PROFILES[urlServiceKey] || null;

  if (matchedUrlIndustry) {
    industrySelect.value = matchedUrlIndustry.id;
    renderMatchedServices(matchedUrlIndustry.id, urlServices);
    if (bannerNotice) {
      bannerNotice.classList.remove('hidden');
      bannerNotice.removeAttribute('hidden');
      if (bannerPrefixEl) bannerPrefixEl.textContent = 'Preselected for your sector:';
      const labelTarget = bannerNotice.querySelector('[data-prefill-industry-name]');
      if (labelTarget) labelTarget.textContent = matchedUrlIndustry.name;
    }
  } else if (matchedServiceProfile) {
    if (serviceCategorySelect) {
      const opt = Array.from(serviceCategorySelect.options).find(
        (o) => o.text.trim() === matchedServiceProfile.category
      );
      if (opt) serviceCategorySelect.value = opt.value || opt.text;
    }
    renderChecklistServices(
      matchedServiceProfile.services,
      urlServices.length ? urlServices : [matchedServiceProfile.services[0]],
      `Recommended deliverables for ${matchedServiceProfile.label} (select all that apply):`
    );
    if (bannerNotice) {
      bannerNotice.classList.remove('hidden');
      bannerNotice.removeAttribute('hidden');
      if (bannerPrefixEl) bannerPrefixEl.textContent = 'Preselected service context:';
      const labelTarget = bannerNotice.querySelector('[data-prefill-industry-name]');
      if (labelTarget) labelTarget.textContent = matchedServiceProfile.label;
    }
  } else {
    renderMatchedServices('', []);
  }

  industrySelect.addEventListener('change', () => {
    renderMatchedServices(industrySelect.value, []);
    const matched = SMART_INDUSTRIES_CONFIG.find(
      (item) => item.id === industrySelect.value
    );
    if (bannerNotice) {
      if (matched) {
        bannerNotice.classList.remove('hidden');
        bannerNotice.removeAttribute('hidden');
        const labelTarget = bannerNotice.querySelector(
          '[data-prefill-industry-name]'
        );
        if (labelTarget) labelTarget.textContent = matched.name;
      } else {
        bannerNotice.classList.add('hidden');
        bannerNotice.setAttribute('hidden', '');
      }
    }
  });

  // Clear field-level inline errors as soon as the visitor edits the field
  [
    ['#enquiry-full-name', 'enquiry-full-name-error'],
    ['#enquiry-business-name', 'enquiry-business-name-error'],
    ['#enquiry-phone', 'enquiry-phone-error'],
    ['#enquiry-email', 'enquiry-email-error'],
    ['#enquiry-details', 'enquiry-details-error']
  ].forEach(([selector, errId]) => {
    const inputEl = form.querySelector(selector);
    if (!inputEl) return;
    inputEl.addEventListener('input', () => {
      if (inputEl.getAttribute('aria-invalid') === 'true') {
        inputEl.removeAttribute('aria-invalid');
        inputEl.classList.remove('border-error', 'ring-1', 'ring-error');
        const errSpan = document.getElementById(errId);
        if (errSpan) {
          errSpan.textContent = '';
          errSpan.setAttribute('hidden', '');
          errSpan.classList.add('hidden');
        }
      }
    });
  });

  // Honest client-side validation + brief compilation + WhatsApp/Call direct dispatch on submit
  let isSubmitting = false;
  let lastSubmitAt = 0;
  const SUBMIT_COOLDOWN_MS = 3000;
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const honeypot = form.querySelector('input[data-hp-trap]');
    if (honeypot && sanitizeControlChars(honeypot.value) !== '') {
      form.reset();
      return;
    }

    const now = Date.now();
    if (isSubmitting || now - lastSubmitAt < SUBMIT_COOLDOWN_MS) {
      errorBanner.textContent = 'Please wait a moment before preparing another enquiry brief.';
      errorBanner.removeAttribute('hidden');
      errorBanner.classList.remove('hidden');
      return;
    }

    const fullNameEl = form.querySelector('#enquiry-full-name');
    const businessNameEl = form.querySelector('#enquiry-business-name');
    const phoneEl = form.querySelector('#enquiry-phone');
    const emailEl = form.querySelector('#enquiry-email');
    const detailsEl = form.querySelector('#enquiry-details');

    const fullName = sanitizeControlChars(fullNameEl?.value);
    const businessName = sanitizeControlChars(businessNameEl?.value);
    const phone = sanitizeControlChars(phoneEl?.value);
    const email = sanitizeControlChars(emailEl?.value);
    const details = sanitizeControlChars(detailsEl?.value);

    const errors = [];
    if (!fullName) errors.push({ el: fullNameEl, errId: 'enquiry-full-name-error', msg: 'Please enter your full name.' });
    else if (fullName.length > 100) errors.push({ el: fullNameEl, errId: 'enquiry-full-name-error', msg: 'Full name must be 100 characters or fewer.' });
    if (businessName.length > 120) errors.push({ el: businessNameEl, errId: 'enquiry-business-name-error', msg: 'Business name must be 120 characters or fewer.' });
    if (!phone) errors.push({ el: phoneEl, errId: 'enquiry-phone-error', msg: 'Please enter your phone number.' });
    else if (phone.length > 24 || !validatePhoneValue(phone)) errors.push({ el: phoneEl, errId: 'enquiry-phone-error', msg: 'Please enter a valid phone number with at least 10 digits.' });
    if (email && (email.length > 150 || !validateEmailValue(email))) errors.push({ el: emailEl, errId: 'enquiry-email-error', msg: 'Please enter a valid email address (for example, name@company.com).' });
    if (details.length > 1500) errors.push({ el: detailsEl, errId: 'enquiry-details-error', msg: 'Project details must be 1,500 characters or fewer.' });

    const fieldErrorMap = [
      [fullNameEl, 'enquiry-full-name-error'],
      [businessNameEl, 'enquiry-business-name-error'],
      [phoneEl, 'enquiry-phone-error'],
      [emailEl, 'enquiry-email-error'],
      [detailsEl, 'enquiry-details-error']
    ];
    fieldErrorMap.forEach(([el, errId]) => {
      if (!el) return;
      el.removeAttribute('aria-invalid');
      el.classList.remove('border-error', 'ring-1', 'ring-error');
      const errSpan = document.getElementById(errId);
      if (errSpan) {
        errSpan.textContent = '';
        errSpan.setAttribute('hidden', '');
        errSpan.classList.add('hidden');
      }
    });

    if (errors.length > 0) {
      errors.forEach((err) => {
        if (err.el) {
          err.el.setAttribute('aria-invalid', 'true');
          err.el.classList.add('border-error', 'ring-1', 'ring-error');
        }
        const errSpan = document.getElementById(err.errId);
        if (errSpan) {
          errSpan.textContent = err.msg;
          errSpan.removeAttribute('hidden');
          errSpan.classList.remove('hidden');
        }
      });
      errorBanner.textContent = errors.map((err) => err.msg).join(' ');
      errorBanner.removeAttribute('hidden');
      errorBanner.classList.remove('hidden');
      if (errors[0].el) errors[0].el.focus();
      return;
    }

    lastSubmitAt = now;
    errorBanner.textContent = '';
    errorBanner.setAttribute('hidden', '');
    errorBanner.classList.add('hidden');

    isSubmitting = true;
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    const industryLabel =
      industrySelect.options[industrySelect.selectedIndex]?.text || 'Not specified';
    const selectedCategory = serviceCategorySelect?.value || 'General Enquiry';
    const preferredMethod = contactMethodSelect?.value || 'WhatsApp Chat';
    const checkedServices = Array.from(
      servicesContainer.querySelectorAll('input[type="checkbox"]:checked')
    ).map((cb) => cb.value);

    const messageLines = [
      `Project Enquiry — Bhaav Digital Agency`,
      `Name: ${fullName.slice(0, 100)}`,
      businessName ? `Business: ${businessName.slice(0, 120)}` : null,
      `Phone: ${phone.slice(0, 24)}`,
      email ? `Email: ${email.slice(0, 150)}` : null,
      `Industry: ${industryLabel}`,
      `Primary Category: ${selectedCategory}`,
      `Preferred Contact Method: ${preferredMethod}`,
      checkedServices.length
        ? `Selected Services: ${checkedServices.join(', ')}`
        : null,
      details ? `Requirements: ${details.slice(0, 1500)}` : null
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/919266347226?text=${encodeURIComponent(
      messageLines.join('\n')
    )}`;

    const renderPreparedSummary = (captureResult) => {
      const endpointOk = Boolean(captureResult && captureResult.endpointDelivered);
      const leadRef = captureResult?.lead?.id ? ` (${captureResult.lead.id})` : '';
      const modeNote = endpointOk
        ? `Enquiry recorded${escapeHtml(leadRef)} and sent to our enquiry intake endpoint. You can also connect immediately on WhatsApp or phone.`
        : `Static website mode${escapeHtml(leadRef)}: saved locally in your browser Lead Workspace and formatted for direct WhatsApp or phone handoff (+91 92663 47226). Not yet transmitted to an external CRM database.`;

      if (!window.BhaavLeadCapture) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'service_enquiry_prepared',
          page_path: window.location.pathname,
          form_id: 'contact-enquiry-form',
          service_name: selectedCategory,
          preferred_contact: preferredMethod
        });
      }

      if (summaryBox) {
        summaryBox.classList.remove('hidden');
        summaryBox.removeAttribute('hidden');
        summaryBox.innerHTML = `
          <div class="flex flex-col gap-3">
            <div class="flex items-start gap-2.5">
              <span class="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5" aria-hidden="true">assignment_turned_in</span>
              <div>
                <h3 class="font-headline text-base font-bold text-primary-navy">Enquiry Brief Prepared</h3>
                <p class="font-body text-xs text-secondary-text mt-0.5">
                  ${modeNote} Read our <a href="../legal/privacy-policy.html" class="text-primary underline hover:text-primary-navy">Privacy Policy</a>.
                </p>
              </div>
            </div>
            <div class="rounded bg-surface border border-outline-variant p-3 font-body text-xs text-on-surface space-y-1">
              <div><strong>Category:</strong> ${escapeHtml(selectedCategory)} | <strong>Industry:</strong> ${escapeHtml(industryLabel)}</div>
              <div><strong>Preferred Method:</strong> ${escapeHtml(preferredMethod)}</div>
              ${checkedServices.length
            ? `<div><strong>Required Services:</strong> ${escapeHtml(checkedServices.join(', '))}</div>`
            : ''
          }
              <div><strong>Contact:</strong> ${escapeHtml(fullName)} (${escapeHtml(phone)}${email ? ` · ${escapeHtml(email)}` : ''})</div>
            </div>
            <div class="flex flex-wrap items-center gap-3">
              <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-primary text-white font-label text-xs font-semibold hover:bg-primary-navy transition-colors">
                <span class="material-symbols-outlined text-[16px]" aria-hidden="true">chat</span>
                <span>Send Brief on WhatsApp</span>
              </a>
              <a href="tel:+919266347226" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-outline bg-surface text-primary-navy font-label text-xs font-semibold hover:border-primary transition-colors">
                <span class="material-symbols-outlined text-[16px]" aria-hidden="true">call</span>
                <span>Call +91 92663 47226</span>
              </a>
            </div>
          </div>
        `;
        summaryBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    };

    if (window.BhaavLeadCapture && typeof window.BhaavLeadCapture.recordLead === 'function') {
      window.BhaavLeadCapture
        .recordLead({
          name: fullName,
          business: businessName,
          phone,
          email,
          service: checkedServices.length ? checkedServices.join(', ') : selectedCategory,
          category: selectedCategory,
          industry: industryLabel,
          selectedServices: checkedServices,
          preferredContact: preferredMethod,
          message: details,
          sourcePage: window.location.pathname,
          sourceForm: 'contact-enquiry-form'
        })
        .then(renderPreparedSummary)
        .finally(() => {
          window.setTimeout(() => {
            isSubmitting = false;
            if (submitBtn) submitBtn.disabled = false;
          }, 500);
        });
    } else {
      renderPreparedSummary(null);
      window.setTimeout(() => {
        isSubmitting = false;
        if (submitBtn) submitBtn.disabled = false;
      }, 800);
    }
  });
})();

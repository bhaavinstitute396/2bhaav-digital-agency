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
  const bannerNotice = document.getElementById('enquiry-prefill-banner');
  const summaryBox = document.getElementById('enquiry-compiled-summary');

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

  function renderMatchedServices(industryId, precheckedList = []) {
    const industry = SMART_INDUSTRIES_CONFIG.find((item) => item.id === industryId);
    const serviceList = industry ? industry.services : GENERAL_SERVICES;
    const normalizedPrechecked = new Set(
      precheckedList.map((s) => s.trim().toLowerCase())
    );

    if (servicesHelper) {
      servicesHelper.textContent = industry
        ? `Recommended solutions for ${industry.name} (select all that apply):`
        : 'Select the services you require:';
    }

    servicesContainer.innerHTML = serviceList
      .map((serviceName, idx) => {
        const isChecked =
          normalizedPrechecked.has(serviceName.toLowerCase()) ||
          (precheckedList.length === 0 && Boolean(industry) && idx === 0);
        const safeId = `req-service-${idx}`;
        return `
          <label for="${safeId}" class="flex items-center gap-2.5 rounded-md border px-3 py-2.5 cursor-pointer transition-colors ${
            isChecked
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

    // Keep visual highlight synced when visitor toggles checkboxes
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

    if (industry && serviceCategorySelect && industry.primaryServiceCategory) {
      const matchingOpt = Array.from(serviceCategorySelect.options).find(
        (opt) => opt.text.trim() === industry.primaryServiceCategory
      );
      if (matchingOpt) {
        serviceCategorySelect.value = matchingOpt.value || matchingOpt.text;
      }
    }
  }

  // Parse URL params (?industry=...&services=...)
  const params = new URLSearchParams(window.location.search);
  const urlIndustry = params.get('industry');
  const urlServices = params.get('services')
    ? params.get('services').split(',').filter(Boolean)
    : [];

  const matchedUrlIndustry = SMART_INDUSTRIES_CONFIG.find(
    (item) => item.id === urlIndustry
  );

  if (matchedUrlIndustry) {
    industrySelect.value = matchedUrlIndustry.id;
    renderMatchedServices(matchedUrlIndustry.id, urlServices);
    if (bannerNotice) {
      bannerNotice.classList.remove('hidden');
      bannerNotice.removeAttribute('hidden');
      const labelTarget = bannerNotice.querySelector('[data-prefill-industry-name]');
      if (labelTarget) labelTarget.textContent = matchedUrlIndustry.name;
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
    if (!fullName) errors.push({ el: fullNameEl, msg: 'Please enter your full name.' });
    else if (fullName.length > 100) errors.push({ el: fullNameEl, msg: 'Full name must be 100 characters or fewer.' });
    if (businessName.length > 120) errors.push({ el: businessNameEl, msg: 'Business name must be 120 characters or fewer.' });
    if (!phone) errors.push({ el: phoneEl, msg: 'Please enter your phone number.' });
    else if (phone.length > 24 || !validatePhoneValue(phone)) errors.push({ el: phoneEl, msg: 'Please enter a valid phone number with at least 10 digits.' });
    if (email && (email.length > 150 || !validateEmailValue(email))) errors.push({ el: emailEl, msg: 'Please enter a valid email address (for example, name@company.com).' });
    if (details.length > 1500) errors.push({ el: detailsEl, msg: 'Project details must be 1,500 characters or fewer.' });

    [fullNameEl, businessNameEl, phoneEl, emailEl, detailsEl].forEach((el) => {
      if (!el) return;
      el.removeAttribute('aria-invalid');
      el.classList.remove('border-error', 'ring-1', 'ring-error');
    });

    if (errors.length > 0) {
      errors.forEach((err) => {
        if (err.el) {
          err.el.setAttribute('aria-invalid', 'true');
          err.el.classList.add('border-error', 'ring-1', 'ring-error');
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
      checkedServices.length
        ? `Selected Services: ${checkedServices.join(', ')}`
        : null,
      details ? `Requirements: ${details.slice(0, 1500)}` : null
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/919266347226?text=${encodeURIComponent(
      messageLines.join('\n')
    )}`;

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
                Static website mode: this form prepares your structured brief without storing data on a remote server. Send it directly via WhatsApp or call +91 92663 47226.
              </p>
            </div>
          </div>
          <div class="rounded bg-surface border border-outline-variant p-3 font-body text-xs text-on-surface space-y-1">
            <div><strong>Industry:</strong> ${escapeHtml(industryLabel)}</div>
            ${
              checkedServices.length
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

    window.setTimeout(() => {
      isSubmitting = false;
      if (submitBtn) submitBtn.disabled = false;
    }, 800);
  });
})();

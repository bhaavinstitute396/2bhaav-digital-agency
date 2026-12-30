/**
 * Shared client-side validation, structured WhatsApp/Call brief preparation,
 * honeypot spam protection, and dataLayer event readiness for Bhaav service landing pages.
 * Operates honestly in static website mode without fabricating backend submission claims.
 */

const WHATSAPP_NUMBER = '919266347226';
const PHONE_DISPLAY = '+91 92663 47226';
const SUBMIT_COOLDOWN_MS = 3000;

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str == null ? '' : String(str);
  return div.innerHTML;
}

function cleanText(str) {
  return String(str == null ? '' : str)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

function validatePhone(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15 && /^[+\d\s().-]+$/.test(value);
}

function emitEvent(name, detail) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: name,
    page_path: window.location.pathname,
    ...detail
  });
}

function setErrorState(input, errEl, message) {
  if (!input) return;
  if (message) {
    input.setAttribute('aria-invalid', 'true');
    input.classList.add('border-error', 'ring-1', 'ring-error');
    if (errEl) {
      errEl.textContent = message;
      errEl.removeAttribute('hidden');
      errEl.classList.remove('hidden');
    }
  } else {
    input.removeAttribute('aria-invalid');
    input.classList.remove('border-error', 'ring-1', 'ring-error');
    if (errEl) {
      errEl.textContent = '';
      errEl.setAttribute('hidden', '');
      errEl.classList.add('hidden');
    }
  }
}

(function initServicePageEnquiry() {
  const form = document.getElementById('service-enquiry-form');
  const summaryBox = document.getElementById('service-enquiry-summary');
  const errorBanner = document.getElementById('service-enquiry-error');
  if (!form || !summaryBox) return;

  const serviceSelect = document.getElementById('svc-service');
  const defaultService = form.getAttribute('data-default-service') || '';
  if (serviceSelect && defaultService) {
    const match = Array.from(serviceSelect.options).find(
      (opt) => opt.value === defaultService || opt.text.trim() === defaultService
    );
    if (match) serviceSelect.value = match.value;
  }

  [
    ['svc-name', 'svc-name-error'],
    ['svc-phone', 'svc-phone-error'],
    ['svc-business', 'svc-business-error'],
    ['svc-details', 'svc-details-error']
  ].forEach(([inputId, errId]) => {
    const input = document.getElementById(inputId);
    if (!input) return;
    if (!input.getAttribute('aria-describedby')) {
      input.setAttribute('aria-describedby', errId);
    }
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') {
        setErrorState(input, document.getElementById(errId), '');
      }
    });
  });

  let lastSubmitAt = 0;

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();

    const hp = form.querySelector('input[data-hp-trap]');
    if (hp && cleanText(hp.value) !== '') {
      form.reset();
      return;
    }

    const now = Date.now();
    if (now - lastSubmitAt < SUBMIT_COOLDOWN_MS) {
      if (errorBanner) {
        errorBanner.textContent = 'Please wait a moment before preparing another enquiry brief.';
        errorBanner.removeAttribute('hidden');
        errorBanner.classList.remove('hidden');
      }
      return;
    }

    const nameEl = document.getElementById('svc-name');
    const phoneEl = document.getElementById('svc-phone');
    const bizEl = document.getElementById('svc-business');
    const svcEl = document.getElementById('svc-service');
    const methodEl = document.getElementById('svc-contact-method');
    const detailsEl = document.getElementById('svc-details');

    const name = cleanText(nameEl?.value);
    const phone = cleanText(phoneEl?.value);
    const business = cleanText(bizEl?.value);
    const service = cleanText(svcEl?.value || defaultService || 'Agency Consultation');
    const contactMethod = cleanText(methodEl?.value || 'WhatsApp Chat');
    const details = cleanText(detailsEl?.value);

    const errors = [];
    if (!name) errors.push({ el: nameEl, errId: 'svc-name-error', msg: 'Please enter your name.' });
    else if (name.length > 100) errors.push({ el: nameEl, errId: 'svc-name-error', msg: 'Name must be 100 characters or fewer.' });

    if (!phone) errors.push({ el: phoneEl, errId: 'svc-phone-error', msg: 'Please enter your phone or WhatsApp number.' });
    else if (!validatePhone(phone)) errors.push({ el: phoneEl, errId: 'svc-phone-error', msg: 'Please enter a valid 10-digit phone number.' });

    if (business.length > 120) errors.push({ el: bizEl, errId: 'svc-business-error', msg: 'Business name must be 120 characters or fewer.' });
    if (details.length > 1500) errors.push({ el: detailsEl, errId: 'svc-details-error', msg: 'Requirements must be 1,500 characters or fewer.' });

    [
      [nameEl, 'svc-name-error'],
      [phoneEl, 'svc-phone-error'],
      [bizEl, 'svc-business-error'],
      [detailsEl, 'svc-details-error']
    ].forEach(([el, id]) => setErrorState(el, document.getElementById(id), ''));

    if (errors.length > 0) {
      errors.forEach((item) => setErrorState(item.el, document.getElementById(item.errId), item.msg));
      if (errorBanner) {
        errorBanner.textContent = errors.map((item) => item.msg).join(' ');
        errorBanner.removeAttribute('hidden');
        errorBanner.classList.remove('hidden');
      }
      if (errors[0].el) errors[0].el.focus();
      return;
    }

    lastSubmitAt = now;
    if (errorBanner) {
      errorBanner.textContent = '';
      errorBanner.setAttribute('hidden', '');
      errorBanner.classList.add('hidden');
    }

    const lines = [
      `Service Enquiry (${service}) — Bhaav Digital Agency`,
      `Name: ${name.slice(0, 100)}`,
      business ? `Business: ${business.slice(0, 120)}` : null,
      `Phone: ${phone.slice(0, 24)}`,
      `Service Interested In: ${service}`,
      `Preferred Contact Method: ${contactMethod}`,
      details ? `Requirements: ${details.slice(0, 1500)}` : null,
      `Source Page: ${window.location.pathname}`
    ].filter(Boolean);

    const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;

    const renderPreparedSummary = (captureResult) => {
      const endpointOk = Boolean(captureResult && captureResult.endpointDelivered);
      const leadRef = captureResult?.lead?.id ? ` (${captureResult.lead.id})` : '';
      const modeText = endpointOk
        ? `Enquiry recorded${escapeHtml(leadRef)} and sent to our active intake endpoint. You can also send your brief immediately via WhatsApp or call ${PHONE_DISPLAY}.`
        : `Static website mode${escapeHtml(leadRef)}: saved locally in your browser Lead Workspace and formatted for direct WhatsApp or phone handoff (${PHONE_DISPLAY}). Not yet stored on an external server database.`;

      if (!window.BhaavLeadCapture) {
        emitEvent('service_enquiry_prepared', {
          form_id: 'service-enquiry-form',
          service_name: service,
          preferred_contact: contactMethod
        });
      }

      summaryBox.classList.remove('hidden');
      summaryBox.removeAttribute('hidden');
      summaryBox.innerHTML = `
        <div class="flex flex-col gap-3">
          <div class="flex items-start gap-2.5">
            <span class="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5" aria-hidden="true">assignment_turned_in</span>
            <div>
              <h3 class="font-headline text-base font-bold text-primary-navy">Enquiry Brief Prepared</h3>
              <p class="font-body text-xs text-secondary-text mt-0.5">
                ${modeText} <a href="../legal/privacy-policy.html" class="text-primary underline hover:text-primary-navy">Privacy Policy</a>.
              </p>
            </div>
          </div>
          <div class="rounded bg-surface border border-outline-variant p-3 font-body text-xs text-on-surface space-y-1">
            <div><strong>Service:</strong> ${escapeHtml(service)}</div>
            <div><strong>Preferred Method:</strong> ${escapeHtml(contactMethod)}</div>
            <div><strong>Contact:</strong> ${escapeHtml(name)}${business ? ` (${escapeHtml(business)})` : ''} · ${escapeHtml(phone)}</div>
            ${details ? `<div><strong>Requirements:</strong> ${escapeHtml(details)}</div>` : ''}
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <a href="${waHref}" target="_blank" rel="noopener noreferrer" data-svc-wa-dispatch class="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-primary text-white font-label text-xs font-semibold hover:bg-primary-navy transition-colors">
              <span class="material-symbols-outlined text-[16px]" aria-hidden="true">chat</span>
              <span>Send Brief on WhatsApp</span>
            </a>
            <a href="tel:+${WHATSAPP_NUMBER}" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-outline bg-surface text-primary-navy font-label text-xs font-semibold hover:border-primary transition-colors">
              <span class="material-symbols-outlined text-[16px]" aria-hidden="true">call</span>
              <span>Call ${PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      `;

      summaryBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    if (window.BhaavLeadCapture && typeof window.BhaavLeadCapture.recordLead === 'function') {
      window.BhaavLeadCapture
        .recordLead({
          name,
          business,
          phone,
          service,
          preferredContact: contactMethod,
          message: details,
          sourcePage: window.location.pathname,
          sourceForm: 'service-enquiry-form'
        })
        .then(renderPreparedSummary);
    } else {
      renderPreparedSummary(null);
    }
  });
})();

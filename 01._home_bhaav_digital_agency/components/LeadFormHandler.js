/**
 * Shared accessible client-side validation, structured summary builder,
 * WhatsApp confirmation handoff (+91 92663 47226), and manual fallback handler
 * for Bhaav Digital Agency static enquiry forms.
 */

const WHATSAPP_NUMBER = '919266347226';
const PHONE_DISPLAY = '+91 92663 47226';
const SUBMIT_COOLDOWN_MS = 3000;

function pushLeadEvent(eventName, payload) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    page_path: window.location.pathname,
    ...payload
  });
}
const FIELD_MAX_LENGTHS = {
  text: 120,
  tel: 24,
  email: 150,
  textarea: 1500,
  default: 200
};

function sanitizeControlChars(value) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

function getFieldMaxLen(cfg, el) {
  if (typeof cfg.maxLength === 'number') return cfg.maxLength;
  const domAttr = el ? parseInt(el.getAttribute('maxlength') || '', 10) : NaN;
  if (!Number.isNaN(domAttr) && domAttr > 0) return domAttr;
  if (el && el.tagName === 'TEXTAREA') return FIELD_MAX_LENGTHS.textarea;
  return FIELD_MAX_LENGTHS[cfg.type] || FIELD_MAX_LENGTHS.default;
}

function validateEmailValue(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function validatePhoneValue(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15 && /^[+\d\s().-]+$/.test(value);
}

function setFieldError(field, errorEl, message) {
  if (!field || !errorEl) return;
  if (message) {
    field.setAttribute('aria-invalid', 'true');
    field.classList.remove('border-outline');
    field.classList.add('border-error', 'ring-1', 'ring-error');
    errorEl.textContent = message;
    errorEl.removeAttribute('hidden');
    errorEl.classList.remove('hidden');
  } else {
    field.removeAttribute('aria-invalid');
    field.classList.remove('border-error', 'ring-1', 'ring-error');
    field.classList.add('border-outline');
    errorEl.textContent = '';
    errorEl.setAttribute('hidden', '');
    errorEl.classList.add('hidden');
  }
}

export function initLeadForm({
  formId,
  summaryId,
  formErrorBannerId,
  inquiryTitle,
  fields
}) {
  const form = document.getElementById(formId);
  const summaryBox = document.getElementById(summaryId);
  const banner = document.getElementById(formErrorBannerId);
  if (!form || !summaryBox) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const submitLabel = submitBtn ? submitBtn.querySelector('[data-submit-label]') : null;
  const originalBtnText = submitLabel ? submitLabel.textContent : '';
  let lastSubmitAt = 0;

  const getFieldEl = (cfg) => document.getElementById(cfg.id);
  const getErrorEl = (cfg) => document.getElementById(`${cfg.id}-error`);

  function validateSingle(cfg) {
    const el = getFieldEl(cfg);
    const errEl = getErrorEl(cfg);
    if (!el) return null;

    const raw = sanitizeControlChars(el.value);
    const maxLen = getFieldMaxLen(cfg, el);

    if (cfg.required && !raw) {
      const msg = cfg.requiredMessage || `Please enter ${cfg.label.toLowerCase()}.`;
      setFieldError(el, errEl, msg);
      return msg;
    }

    if (raw && raw.length > maxLen) {
      const msg = `${cfg.label} must be ${maxLen} characters or fewer.`;
      setFieldError(el, errEl, msg);
      return msg;
    }

    if (raw && cfg.type === 'email' && !validateEmailValue(raw)) {
      const msg = 'Please enter a valid email address (for example, name@company.com).';
      setFieldError(el, errEl, msg);
      return msg;
    }

    if (raw && cfg.type === 'tel' && !validatePhoneValue(raw)) {
      const msg = 'Please enter a valid phone number with at least 10 digits.';
      setFieldError(el, errEl, msg);
      return msg;
    }

    setFieldError(el, errEl, '');
    return null;
  }

  // Live re-validation while user corrects errors
  fields.forEach((cfg) => {
    const el = getFieldEl(cfg);
    if (!el) return;
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true') {
        validateSingle(cfg);
      }
    });
    el.addEventListener('blur', () => {
      if ((el.value || '').trim() !== '' || el.getAttribute('aria-invalid') === 'true') {
        validateSingle(cfg);
      }
    });
  });

  function buildEscapeSafeText(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function renderSummary(collectedRows, marketingOptIn, captureResult) {
    const plainLines = [
      `${inquiryTitle} — Bhaav Digital Agency`,
      ...collectedRows.map((row) => `${row.label}: ${row.value}`),
      `Optional Marketing Updates Consent: ${marketingOptIn ? 'Yes (Opted In)' : 'No'}`
    ];
    const messageBody = plainLines.join('\n');
    const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageBody)}`;
    const endpointOk = Boolean(captureResult && captureResult.endpointDelivered);
    const leadRef = captureResult?.lead?.id ? ` (${buildEscapeSafeText(captureResult.lead.id)})` : '';
    const modeExplanation = endpointOk
      ? `Recorded${leadRef} and sent to our active enquiry intake endpoint. You can also send directly via WhatsApp (${PHONE_DISPLAY}).`
      : `Static website mode${leadRef}: prepared and stored locally in your browser Lead Workspace so you can confirm via WhatsApp (${PHONE_DISPLAY}) or phone. No automatic external database storage is active.`;

    const rowsHtml = collectedRows
      .map(
        (row) => `
          <div class="flex flex-col sm:flex-row sm:justify-between gap-1 py-1.5 border-b border-outline-variant/60 last:border-b-0">
            <dt class="font-label text-label-sm text-secondary-text shrink-0">${buildEscapeSafeText(row.label)}</dt>
            <dd class="font-body text-body-sm font-medium text-on-surface sm:text-right break-words">${buildEscapeSafeText(row.value)}</dd>
          </div>
        `
      )
      .join('');

    summaryBox.innerHTML = `
      <div class="rounded-lg border border-primary/35 bg-surface-subtle p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-start justify-between gap-gutter-sm">
          <div class="flex items-start gap-2.5">
            <span class="material-symbols-outlined text-[22px] text-primary mt-0.5 shrink-0" aria-hidden="true">task_alt</span>
            <div>
              <h3 class="font-headline text-headline-sm text-primary-navy">Enquiry Summary Ready — Confirm WhatsApp Handoff</h3>
              <p class="font-body text-body-sm text-secondary-text mt-0.5">
                ${modeExplanation} See our <a href="../legal/privacy-policy.html" class="text-primary underline hover:text-primary-navy">Privacy Policy</a>.
              </p>
            </div>
          </div>
        </div>

        <dl class="rounded-md bg-surface border border-outline-variant px-gutter-md py-2">
          ${rowsHtml}
          <div class="flex flex-col sm:flex-row sm:justify-between gap-1 py-1.5">
            <dt class="font-label text-label-sm text-secondary-text shrink-0">Optional Updates Consent</dt>
            <dd class="font-body text-body-sm font-medium text-on-surface sm:text-right">${marketingOptIn ? 'Yes (Opted In)' : 'No'}</dd>
          </div>
        </dl>

        <div class="flex flex-wrap items-center gap-gutter-sm">
          <a
            href="${whatsappHref}"
            target="_blank"
            rel="noopener noreferrer"
            data-whatsapp-confirm
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">chat</span>
            <span>Confirm &amp; Send via WhatsApp</span>
          </a>

          <button
            type="button"
            data-copy-summary
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-gutter-md py-3 rounded border border-outline bg-surface text-primary-navy font-label text-label-md hover:border-primary hover:bg-primary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span class="material-symbols-outlined text-[17px]" aria-hidden="true">content_copy</span>
            <span>Copy Summary</span>
          </button>

          <a
            href="tel:+919266347226"
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-gutter-md py-3 rounded border border-outline bg-surface text-primary font-label text-label-md hover:border-primary hover:bg-primary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span class="material-symbols-outlined text-[17px]" aria-hidden="true">call</span>
            <span>Call ${PHONE_DISPLAY}</span>
          </a>
        </div>

        <div class="rounded bg-surface border border-outline-variant p-gutter-sm">
          <p class="font-label text-label-sm text-primary-navy">WhatsApp not opening on your device?</p>
          <p class="font-body text-body-sm text-secondary-text mt-0.5">
            Use <strong>Copy Summary</strong> above and call <strong>${PHONE_DISPLAY}</strong> or paste your message directly into WhatsApp mobile/desktop:
          </p>
          <pre data-fallback-preview class="mt-2 p-2.5 rounded bg-surface-subtle border border-outline-variant font-mono text-xs text-on-surface whitespace-pre-wrap break-words select-all">${buildEscapeSafeText(messageBody)}</pre>
          <p data-copy-status aria-live="polite" class="font-label text-label-sm text-primary mt-1.5 hidden" hidden></p>
        </div>
      </div>
    `;

    summaryBox.removeAttribute('hidden');
    summaryBox.classList.remove('hidden');

    const copyBtn = summaryBox.querySelector('[data-copy-summary]');
    const waConfirmLink = summaryBox.querySelector('[data-whatsapp-confirm]');
    if (waConfirmLink) {
      waConfirmLink.addEventListener('click', () => {
        pushLeadEvent('bhaav_whatsapp_handoff_click', {
          inquiry_title: inquiryTitle,
          marketing_opt_in: marketingOptIn
        });
      });
    }
    const copyStatus = summaryBox.querySelector('[data-copy-status]');
    if (copyBtn && copyStatus) {
      copyBtn.addEventListener('click', async () => {
        try {
          if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            await navigator.clipboard.writeText(messageBody);
          } else {
            const ta = document.createElement('textarea');
            ta.value = messageBody;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          }
          copyStatus.textContent = 'Enquiry summary copied to clipboard.';
        } catch {
          copyStatus.textContent = 'Automatic copy was blocked by the browser — select the text block above and copy manually.';
        }
        copyStatus.removeAttribute('hidden');
        copyStatus.classList.remove('hidden');
      });
    }

    summaryBox.focus({ preventScroll: false });
    summaryBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const honeypot = form.querySelector('input[data-hp-trap]');
    if (honeypot && sanitizeControlChars(honeypot.value) !== '') {
      form.reset();
      return;
    }

    const now = Date.now();
    if (now - lastSubmitAt < SUBMIT_COOLDOWN_MS) {
      if (banner) {
        banner.textContent = 'Please wait a moment before preparing another enquiry summary.';
        banner.removeAttribute('hidden');
        banner.classList.remove('hidden');
      }
      return;
    }

    let firstInvalidEl = null;
    const errors = [];

    fields.forEach((cfg) => {
      const errMsg = validateSingle(cfg);
      if (errMsg) {
        errors.push(errMsg);
        if (!firstInvalidEl) {
          firstInvalidEl = getFieldEl(cfg);
        }
      }
    });

    if (errors.length > 0) {
      if (banner) {
        banner.textContent = `Please fix ${errors.length} highlighted field${errors.length > 1 ? 's' : ''} before submitting.`;
        banner.removeAttribute('hidden');
        banner.classList.remove('hidden');
      }
      if (summaryBox) {
        summaryBox.setAttribute('hidden', '');
        summaryBox.classList.add('hidden');
      }
      if (firstInvalidEl) {
        firstInvalidEl.focus();
      }
      return;
    }

    lastSubmitAt = now;

    if (banner) {
      banner.textContent = '';
      banner.setAttribute('hidden', '');
      banner.classList.add('hidden');
    }

    if (submitBtn) {
      submitBtn.setAttribute('disabled', 'true');
      submitBtn.setAttribute('aria-busy', 'true');
      if (submitLabel) submitLabel.textContent = 'Preparing Enquiry Summary...';
    }

    const collectedRows = [];
    fields.forEach((cfg) => {
      const el = getFieldEl(cfg);
      if (!el) return;
      const maxLen = getFieldMaxLen(cfg, el);
      const val = sanitizeControlChars(el.value).slice(0, maxLen);
      if (val) {
        collectedRows.push({ label: cfg.label, value: val });
      }
    });

    const marketingCheckbox = form.querySelector('[data-marketing-consent]');
    const marketingOptIn = Boolean(marketingCheckbox && marketingCheckbox.checked);

    window.setTimeout(async () => {
      const findRow = (matcher) =>
        collectedRows.find((r) => matcher.test(r.label.toLowerCase()))?.value || '';

      let captureResult = null;
      if (window.BhaavLeadCapture && typeof window.BhaavLeadCapture.recordLead === 'function') {
        captureResult = await window.BhaavLeadCapture.recordLead({
          name: findRow(/name/) || 'Enquiry Lead',
          business: findRow(/business|company|brand/),
          phone: findRow(/phone|whatsapp|mobile|contact/),
          email: findRow(/email/),
          service: findRow(/package|service|subject|requirement/) || inquiryTitle,
          category: inquiryTitle,
          preferredContact: findRow(/method|preferred/) || 'WhatsApp Chat',
          message: collectedRows.map((r) => `${r.label}: ${r.value}`).join(' | '),
          marketingOptIn,
          sourcePage: window.location.pathname,
          sourceForm: formId
        });
      } else {
        pushLeadEvent('service_enquiry_prepared', {
          form_id: formId,
          service_name: inquiryTitle,
          field_count: collectedRows.length,
          marketing_opt_in: marketingOptIn
        });
      }

      if (submitBtn) {
        submitBtn.removeAttribute('disabled');
        submitBtn.removeAttribute('aria-busy');
        if (submitLabel) submitLabel.textContent = originalBtnText;
      }
      renderSummary(collectedRows, marketingOptIn, captureResult);
    }, 180);
  });
}

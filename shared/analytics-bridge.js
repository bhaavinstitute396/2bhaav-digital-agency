/**
 * Bhaav Digital Agency — Privacy-Safe Analytics Event Bridge
 * ------------------------------------------------------------------------------------
 * Pushes structured, strictly NON-PII events into window.dataLayer so GA4 / GTM /
 * Meta Pixel triggers can be attached cleanly once tracking IDs and consent/CSP are approved.
 *
 * Canonical event contract:
 * - form_start: first interaction with a website enquiry form
 * - contact_method_selected: user switches preferred contact method or clicks contact choice
 * - service_enquiry_prepared: browser validated and formatted a structured enquiry brief
 * - whatsapp_click: outbound click on wa.me / WhatsApp link (NOT treated as a confirmed CRM lead)
 * - phone_click: outbound click on tel: number
 * - email_click: outbound click on mailto: link
 * - form_submit / generate_lead: fired ONLY when an active HTTPS backend endpoint responds HTTP 2xx
 */
(function initBhaavAnalyticsBridge() {
  if (typeof window === 'undefined') return;

  const PII_BLOCKLIST = new Set([
    'name',
    'fullName',
    'full_name',
    'phone',
    'tel',
    'email',
    'message',
    'details',
    'notes',
    'business',
    'businessName'
  ]);

  function sanitizeNonPii(payload) {
    const clean = {};
    if (!payload || typeof payload !== 'object') return clean;
    Object.keys(payload).forEach((key) => {
      if (PII_BLOCKLIST.has(key)) return;
      const val = payload[key];
      if (typeof val === 'string') {
        clean[key] = val.trim().slice(0, 140);
      } else if (typeof val === 'number' || typeof val === 'boolean') {
        clean[key] = val;
      }
    });
    return clean;
  }

  function pushDataLayer(eventName, payload) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      page_path: window.location.pathname,
      ...sanitizeNonPii(payload)
    });
  }

  function getLinkLocation(anchor) {
    if (!anchor) return 'unknown';
    if (anchor.closest('header, nav')) return 'navbar';
    if (anchor.closest('footer')) return 'footer';
    if (anchor.closest('form, [id*="summary"]')) return 'enquiry_workspace';
    return 'page_body';
  }

  const startedForms = new WeakSet();

  document.addEventListener('focusin', (ev) => {
    const target = ev.target;
    if (!(target instanceof HTMLElement)) return;
    const form = target.closest('form');
    if (!form || startedForms.has(form)) return;
    startedForms.add(form);
    const formId =
      form.id ||
      form.closest('section[id]')?.id ||
      form.getAttribute('data-default-service') ||
      'enquiry_form';
    pushDataLayer('form_start', { form_id: formId });
  });

  document.addEventListener('change', (ev) => {
    const target = ev.target;
    if (!(target instanceof HTMLElement)) return;
    if (
      target.id === 'enquiry-contact-method' ||
      target.id === 'svc-contact-method' ||
      target.id === 'podcast-contact-method' ||
      target.id === 'gst-contact-method' ||
      target.matches('[data-track-contact-method]')
    ) {
      const value =
        target instanceof HTMLSelectElement || target instanceof HTMLInputElement
          ? target.value
          : target.textContent;
      pushDataLayer('contact_method_selected', {
        contact_method: value || 'selected',
        form_id: target.closest('form')?.id || target.closest('section[id]')?.id || 'form'
      });
    }
  });

  document.addEventListener('click', (ev) => {
    const anchor = ev.target instanceof Element ? ev.target.closest('a[href]') : null;
    if (!anchor) return;
    const href = anchor.getAttribute('href') || '';
    const linkLocation = getLinkLocation(anchor);

    if (/^tel:/i.test(href)) {
      pushDataLayer('phone_click', { link_location: linkLocation });
    } else if (/^mailto:/i.test(href)) {
      pushDataLayer('email_click', { link_location: linkLocation });
    } else if (/wa\.me|api\.whatsapp\.com|whatsapp\.com/i.test(href)) {
      pushDataLayer('whatsapp_click', { link_location: linkLocation });
    }
  });

  window.BhaavAnalytics = {
    trackEvent: pushDataLayer,
    trackServicePrepared(detail) {
      pushDataLayer('service_enquiry_prepared', detail || {});
    },
    trackBackendLeadConfirmed(detail) {
      // Fired strictly when a live HTTPS backend confirms HTTP 2xx receipt.
      pushDataLayer('form_submit', detail || {});
      pushDataLayer('generate_lead', detail || {});
    }
  };
})();

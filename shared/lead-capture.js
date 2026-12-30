/**
 * Bhaav Digital Agency — Central Lead Capture, UTM Attribution & Storage Module
 * ------------------------------------------------------------------------------------
 * Responsibilities:
 * 1. Capture UTM / ad click-ID / referrer / first-landing-page attribution into sessionStorage
 *    so attribution survives navigation into Contact Us or service landing pages.
 * 2. Deduplicate accidental rapid double-submissions within a 3-second cooldown window.
 * 3. Persist enquiry records honestly into localStorage ('bhaav_agency_leads_v1') for the
 *    local Lead Management Workspace (/lead-dashboard/) with clear mode labeling.
 * 4. Optional HTTPS endpoint dispatch (window.BHAAV_LEAD_ENDPOINT or BHAAV_TRACKING_CONFIG.leadEndpoint):
 *    NEVER fakes backend delivery when offline or unconfigured. Fires backend conversion events
 *    ('form_submit', 'generate_lead') ONLY when an active HTTPS endpoint returns HTTP 2xx.
 * 5. Provide CSV formula-injection neutralization and CRUD helpers for /lead-dashboard/.
 * 6. Zero secrets, zero admin credentials, and zero PII pushed to window.dataLayer.
 */
(function initBhaavLeadCapture() {
  if (typeof window === 'undefined') return;

  const STORAGE_KEY = 'bhaav_agency_leads_v1';
  const ATTR_KEY = 'bhaav_attribution_v1';
  const DUPLICATE_COOLDOWN_MS = 3000;
  const ALLOWED_STATUSES = [
    'New',
    'Contacted',
    'Qualified',
    'Proposal Sent',
    'Won',
    'Not Converted',
    'Spam'
  ];

  const recentSubmissionKeys = new Map();

  function safeTrim(value, maxLen) {
    const cleaned = String(value == null ? '' : value)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .trim();
    return typeof maxLen === 'number' ? cleaned.slice(0, maxLen) : cleaned;
  }

  function safeJsonParse(raw, fallback) {
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function captureAttribution() {
    const existing = safeJsonParse(window.sessionStorage.getItem(ATTR_KEY), null) || {};
    let params;
    try {
      params = new URLSearchParams(window.location.search || '');
    } catch {
      params = null;
    }

    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'];
    const utm = { ...(existing.utm || {}) };
    if (params) {
      keys.forEach((key) => {
        const val = safeTrim(params.get(key), 150);
        if (val) utm[key] = val;
      });
    }

    const referrer = existing.referrer || safeTrim(document.referrer || '', 300) || 'direct';
    const landingPage = existing.landingPage || window.location.pathname;
    const attribution = {
      utm,
      referrer,
      landingPage,
      capturedAt: existing.capturedAt || new Date().toISOString()
    };

    try {
      window.sessionStorage.setItem(ATTR_KEY, JSON.stringify(attribution));
    } catch {
      // Ignore storage quota or private-mode restrictions safely.
    }
    return attribution;
  }

  const initialAttribution = captureAttribution();

  function getAttribution() {
    return safeJsonParse(window.sessionStorage.getItem(ATTR_KEY), null) || initialAttribution;
  }

  function getLeads() {
    try {
      const parsed = safeJsonParse(window.localStorage.getItem(STORAGE_KEY), []);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveLeads(leads) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
      return true;
    } catch {
      return false;
    }
  }

  function createLeadId() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `BHV-${y}${m}${d}-${rand}`;
  }

  function normalizeLead(raw) {
    const attr = getAttribution();
    const nowIso = new Date().toISOString();
    const status = ALLOWED_STATUSES.includes(raw.status) ? raw.status : 'New';
    return {
      id: safeTrim(raw.id, 40) || createLeadId(),
      createdAt: raw.createdAt || nowIso,
      updatedAt: raw.updatedAt || nowIso,
      status,
      mode: safeTrim(raw.mode, 40) || 'local-browser-workspace',
      endpointDelivered: Boolean(raw.endpointDelivered),
      endpointStatus: typeof raw.endpointStatus === 'number' ? raw.endpointStatus : null,
      name: safeTrim(raw.name, 100),
      business: safeTrim(raw.business, 120),
      phone: safeTrim(raw.phone, 24),
      email: safeTrim(raw.email, 150),
      service: safeTrim(raw.service, 160) || 'General Agency Enquiry',
      category: safeTrim(raw.category, 140) || '',
      industry: safeTrim(raw.industry, 120) || '',
      selectedServices: Array.isArray(raw.selectedServices)
        ? raw.selectedServices.map((s) => safeTrim(s, 120)).filter(Boolean).slice(0, 12)
        : [],
      preferredContact: safeTrim(raw.preferredContact, 80) || 'WhatsApp Chat',
      message: safeTrim(raw.message, 1500),
      marketingOptIn: Boolean(raw.marketingOptIn),
      sourcePage: safeTrim(raw.sourcePage, 240) || window.location.pathname,
      sourceForm: safeTrim(raw.sourceForm, 80) || 'website-form',
      landingPage: safeTrim(raw.landingPage || attr.landingPage, 240),
      referrer: safeTrim(raw.referrer || attr.referrer, 300),
      utm: raw.utm && typeof raw.utm === 'object' ? raw.utm : attr.utm || {},
      assignedTo: safeTrim(raw.assignedTo, 80) || '',
      followupDate: safeTrim(raw.followupDate, 30) || '',
      notes: safeTrim(raw.notes, 2000) || ''
    };
  }

  function getConfiguredEndpoint() {
    const cfg = window.BHAAV_TRACKING_CONFIG || {};
    const raw =
      (typeof window.BHAAV_LEAD_ENDPOINT === 'string' && window.BHAAV_LEAD_ENDPOINT.trim()) ||
      (typeof cfg.leadEndpoint === 'string' && cfg.leadEndpoint.trim()) ||
      '';
    return /^https:\/\//i.test(raw) ? raw : '';
  }

  function isDuplicateRecent(phone, service) {
    const key = `${safeTrim(phone, 24).replace(/\D/g, '')}|${safeTrim(service, 120).toLowerCase()}`;
    const last = recentSubmissionKeys.get(key) || 0;
    const now = Date.now();
    if (now - last < DUPLICATE_COOLDOWN_MS) {
      return true;
    }
    recentSubmissionKeys.set(key, now);
    return false;
  }

  async function recordLead(rawLead) {
    const normalized = normalizeLead(rawLead || {});
    if (isDuplicateRecent(normalized.phone, normalized.service)) {
      return { ok: false, duplicateBlocked: true, mode: 'duplicate-guard', lead: null };
    }

    const endpoint = getConfiguredEndpoint();
    normalized.mode = endpoint ? 'endpoint-pending' : 'local-browser-workspace';

    const currentLeads = getLeads();
    currentLeads.unshift(normalized);
    saveLeads(currentLeads);

    let endpointOk = false;
    let endpointStatus = null;

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(normalized),
          keepalive: true
        });
        endpointStatus = res.status;
        endpointOk = Boolean(res.ok);
        updateLead(normalized.id, {
          mode: endpointOk ? 'endpoint-delivered' : 'endpoint-failed-fallback',
          endpointDelivered: endpointOk,
          endpointStatus
        });
      } catch {
        endpointOk = false;
        updateLead(normalized.id, {
          mode: 'endpoint-failed-fallback',
          endpointDelivered: false,
          endpointStatus: null
        });
      }
    }

    const finalLead = getLeads().find((item) => item.id === normalized.id) || normalized;
    const analytics = window.BhaavAnalytics;
    if (analytics && typeof analytics.trackServicePrepared === 'function') {
      analytics.trackServicePrepared({
        form_id: finalLead.sourceForm,
        service_name: finalLead.service,
        preferred_contact: finalLead.preferredContact,
        storage_mode: finalLead.mode
      });
    }
    if (endpointOk && analytics && typeof analytics.trackBackendLeadConfirmed === 'function') {
      analytics.trackBackendLeadConfirmed({
        form_id: finalLead.sourceForm,
        service_name: finalLead.service
      });
    }

    return {
      ok: true,
      mode: endpointOk ? 'endpoint' : endpoint ? 'local-fallback' : 'local-browser-workspace',
      endpointDelivered: endpointOk,
      endpointStatus,
      lead: finalLead
    };
  }

  function updateLead(id, patch) {
    const leads = getLeads();
    const idx = leads.findIndex((item) => item.id === id);
    if (idx === -1) return null;
    const nextStatus = patch.status && ALLOWED_STATUSES.includes(patch.status)
      ? patch.status
      : leads[idx].status;
    leads[idx] = {
      ...leads[idx],
      ...patch,
      status: nextStatus,
      updatedAt: new Date().toISOString()
    };
    saveLeads(leads);
    return leads[idx];
  }

  function deleteLead(id) {
    const leads = getLeads();
    const filtered = leads.filter((item) => item.id !== id);
    if (filtered.length === leads.length) return false;
    return saveLeads(filtered);
  }

  function getDueFollowups(leadsInput) {
    const leads = Array.isArray(leadsInput) ? leadsInput : getLeads();
    const todayStr = new Date().toISOString().slice(0, 10);
    return leads.filter((lead) => {
      if (!lead.followupDate) return false;
      if (['Won', 'Not Converted', 'Spam'].includes(lead.status)) return false;
      return lead.followupDate <= todayStr;
    });
  }

  function sanitizeCsvCell(value) {
    const raw = String(value == null ? '' : value).replace(/\r?\n/g, ' ');
    // Prevent spreadsheet formula injection (=, +, -, @, tab, CR)
    const formulaSafe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
    return `"${formulaSafe.replace(/"/g, '""')}"`;
  }

  function buildCsv(leadsInput) {
    const leads = Array.isArray(leadsInput) ? leadsInput : getLeads();
    const headers = [
      'Lead ID',
      'Created At',
      'Status',
      'Mode',
      'Full Name',
      'Business Name',
      'Phone',
      'Email',
      'Service',
      'Industry',
      'Preferred Contact',
      'Requirements / Message',
      'Source Page',
      'Landing Page',
      'Referrer',
      'UTM Source',
      'UTM Medium',
      'UTM Campaign',
      'Assigned To',
      'Follow-up Date',
      'Internal Notes'
    ];
    const rows = leads.map((lead) => [
      lead.id,
      lead.createdAt,
      lead.status,
      lead.mode,
      lead.name,
      lead.business,
      lead.phone,
      lead.email,
      lead.service,
      lead.industry,
      lead.preferredContact,
      lead.message,
      lead.sourcePage,
      lead.landingPage,
      lead.referrer,
      lead.utm?.utm_source || '',
      lead.utm?.utm_medium || '',
      lead.utm?.utm_campaign || '',
      lead.assignedTo,
      lead.followupDate,
      lead.notes
    ]);

    return [headers, ...rows]
      .map((row) => row.map(sanitizeCsvCell).join(','))
      .join('\n');
  }

  window.BhaavLeadCapture = {
    STORAGE_KEY,
    ATTR_KEY,
    ALLOWED_STATUSES,
    captureAttribution,
    getAttribution,
    getConfiguredEndpoint,
    getLeads,
    saveLeads,
    normalizeLead,
    recordLead,
    updateLead,
    deleteLead,
    getDueFollowups,
    sanitizeCsvCell,
    buildCsv
  };
})();

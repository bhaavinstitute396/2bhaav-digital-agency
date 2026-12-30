/**
 * Bhaav Digital Agency — Lead Management Workspace Controller
 * Reads/writes leads safely via window.BhaavLeadCapture without credentials or unsafe HTML injection.
 */
(function initLeadDashboard() {
  const store = window.BhaavLeadCapture;
  if (!store) return;

  const STATUS_BADGE_MAP = {
    'New': 'ld-badge--new',
    'Contacted': 'ld-badge--contacted',
    'Qualified': 'ld-badge--qualified',
    'Proposal Sent': 'ld-badge--proposal',
    'Won': 'ld-badge--won',
    'Not Converted': 'ld-badge--lost',
    'Spam': 'ld-badge--spam'
  };

  let selectedId = null;

  const el = {
    modeBadge: document.getElementById('ld-mode-badge'),
    modeDesc: document.getElementById('ld-mode-description'),
    dueCount: document.getElementById('ld-due-count'),
    duePill: document.getElementById('ld-due-pill'),
    kpiTotal: document.getElementById('ld-kpi-total'),
    kpiNew: document.getElementById('ld-kpi-new'),
    kpiActive: document.getElementById('ld-kpi-active'),
    kpiWon: document.getElementById('ld-kpi-won'),
    kpiDue: document.getElementById('ld-kpi-due'),
    search: document.getElementById('ld-search'),
    filterStatus: document.getElementById('ld-filter-status'),
    filterService: document.getElementById('ld-filter-service'),
    filterDate: document.getElementById('ld-filter-date'),
    filterDueOnly: document.getElementById('ld-filter-due-only'),
    resetFiltersBtn: document.getElementById('ld-reset-filters-btn'),
    resultCount: document.getElementById('ld-result-count'),
    emptyState: document.getElementById('ld-empty-state'),
    tableWrap: document.getElementById('ld-table-wrap'),
    tableBody: document.getElementById('ld-table-body'),
    cardsWrap: document.getElementById('ld-cards-wrap'),
    openAddBtn: document.getElementById('ld-open-add-btn'),
    closeAddBtn: document.getElementById('ld-close-add-btn'),
    addPanel: document.getElementById('ld-add-panel'),
    addForm: document.getElementById('ld-add-form'),
    exportCsvBtn: document.getElementById('ld-export-csv-btn'),
    exportJsonBtn: document.getElementById('ld-export-json-btn'),
    detPlaceholder: document.getElementById('ld-detail-placeholder'),
    detForm: document.getElementById('ld-detail-form'),
    detId: document.getElementById('ld-det-id'),
    detName: document.getElementById('ld-det-name'),
    detBusiness: document.getElementById('ld-det-business'),
    detStatusBadge: document.getElementById('ld-det-status-badge'),
    detWa: document.getElementById('ld-det-wa'),
    detTel: document.getElementById('ld-det-tel'),
    detMail: document.getElementById('ld-det-mail'),
    detPhone: document.getElementById('ld-det-phone'),
    detEmail: document.getElementById('ld-det-email'),
    detService: document.getElementById('ld-det-service'),
    detPreferred: document.getElementById('ld-det-preferred'),
    detSource: document.getElementById('ld-det-source'),
    detUtm: document.getElementById('ld-det-utm'),
    detMode: document.getElementById('ld-det-mode'),
    detCreated: document.getElementById('ld-det-created'),
    detMessage: document.getElementById('ld-det-message'),
    detStatus: document.getElementById('ld-det-status'),
    detAssigned: document.getElementById('ld-det-assigned'),
    detFollowup: document.getElementById('ld-det-followup'),
    detNotes: document.getElementById('ld-det-notes'),
    detDelete: document.getElementById('ld-det-delete'),
    detFeedback: document.getElementById('ld-det-feedback')
  };

  function escapeText(value) {
    return String(value == null ? '' : value);
  }

  function escapeHtml(value) {
    const div = document.createElement('div');
    div.textContent = escapeText(value);
    return div.innerHTML;
  }

  function formatDateShort(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function formatUtm(lead) {
    const u = lead.utm || {};
    const parts = [u.utm_source, u.utm_medium, u.utm_campaign].filter(Boolean);
    if (parts.length) return parts.join(' / ');
    return lead.referrer && lead.referrer !== 'direct' ? lead.referrer : 'direct';
  }

  function updateEndpointBanner() {
    const ep = store.getConfiguredEndpoint();
    if (ep && el.modeBadge && el.modeDesc) {
      el.modeBadge.textContent = 'Connected HTTPS Endpoint + Local Mirror';
      el.modeDesc.textContent = `Submissions dispatch to the configured HTTPS endpoint (${ep}) and mirror into local workspace storage.`;
    }
  }

  function populateServiceFilter(leads) {
    if (!el.filterService) return;
    const prev = el.filterService.value;
    const services = Array.from(new Set(leads.map((l) => l.service).filter(Boolean))).sort();
    el.filterService.innerHTML = '<option value="">All Services</option>';
    services.forEach((svc) => {
      const opt = document.createElement('option');
      opt.value = svc;
      opt.textContent = svc;
      el.filterService.appendChild(opt);
    });
    if (services.includes(prev)) el.filterService.value = prev;
  }

  function filterLeads(allLeads) {
    const q = (el.search?.value || '').trim().toLowerCase();
    const st = el.filterStatus?.value || '';
    const svc = el.filterService?.value || '';
    const range = el.filterDate?.value || '';
    const dueOnly = Boolean(el.filterDueOnly?.checked);
    const todayStr = new Date().toISOString().slice(0, 10);
    const nowMs = Date.now();

    return allLeads.filter((lead) => {
      if (st && lead.status !== st) return false;
      if (svc && lead.service !== svc) return false;
      if (dueOnly) {
        if (!lead.followupDate || ['Won', 'Not Converted', 'Spam'].includes(lead.status)) return false;
        if (lead.followupDate > todayStr) return false;
      }
      if (range) {
        const createdMs = Date.parse(lead.createdAt || '');
        if (Number.isNaN(createdMs)) return false;
        if (range === 'today' && (lead.createdAt || '').slice(0, 10) !== todayStr) return false;
        if (range === '7d' && nowMs - createdMs > 7 * 86400000) return false;
        if (range === '30d' && nowMs - createdMs > 30 * 86400000) return false;
      }
      if (q) {
        const haystack = [
          lead.id,
          lead.name,
          lead.business,
          lead.phone,
          lead.email,
          lead.service,
          lead.category,
          lead.industry,
          lead.message,
          lead.notes,
          lead.sourcePage,
          formatUtm(lead)
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  function renderKpis(allLeads) {
    const due = store.getDueFollowups(allLeads).length;
    const newCount = allLeads.filter((l) => l.status === 'New').length;
    const activeCount = allLeads.filter((l) =>
      ['Contacted', 'Qualified', 'Proposal Sent'].includes(l.status)
    ).length;
    const wonCount = allLeads.filter((l) => l.status === 'Won').length;

    if (el.kpiTotal) el.kpiTotal.textContent = String(allLeads.length);
    if (el.kpiNew) el.kpiNew.textContent = String(newCount);
    if (el.kpiActive) el.kpiActive.textContent = String(activeCount);
    if (el.kpiWon) el.kpiWon.textContent = String(wonCount);
    if (el.kpiDue) el.kpiDue.textContent = String(due);
    if (el.dueCount) el.dueCount.textContent = String(due);
  }

  function selectLead(id) {
    selectedId = id;
    const leads = store.getLeads();
    const lead = leads.find((item) => item.id === id);
    if (!lead) {
      selectedId = null;
      if (el.detPlaceholder) {
        el.detPlaceholder.hidden = false;
        el.detPlaceholder.classList.remove('hidden');
      }
      if (el.detForm) {
        el.detForm.hidden = true;
        el.detForm.classList.add('hidden');
        el.detForm.classList.remove('flex');
      }
      return;
    }

    if (el.detPlaceholder) {
      el.detPlaceholder.hidden = true;
      el.detPlaceholder.classList.add('hidden');
    }
    if (el.detForm) {
      el.detForm.hidden = false;
      el.detForm.classList.remove('hidden');
      el.detForm.classList.add('flex');
    }

    el.detId.textContent = lead.id;
    el.detName.textContent = lead.name || 'Unnamed Enquiry';
    el.detBusiness.textContent = lead.business || 'Independent / Direct Enquiry';
    el.detStatusBadge.textContent = lead.status;
    el.detStatusBadge.className = `ld-badge shrink-0 ${STATUS_BADGE_MAP[lead.status] || 'ld-badge--new'}`;

    const cleanDigits = (lead.phone || '').replace(/\D/g, '');
    el.detWa.href = cleanDigits
      ? `https://wa.me/${cleanDigits.length === 10 ? '91' + cleanDigits : cleanDigits}?text=${encodeURIComponent(`Hi ${lead.name || ''}, following up from Bhaav Digital Agency regarding your ${lead.service} enquiry.`)}`
      : 'https://wa.me/919266347226';
    el.detTel.href = lead.phone ? `tel:${lead.phone}` : 'tel:+919266347226';

    if (lead.email) {
      el.detMail.href = `mailto:${lead.email}`;
      el.detMail.hidden = false;
      el.detMail.classList.remove('hidden');
    } else {
      el.detMail.hidden = true;
      el.detMail.classList.add('hidden');
    }

    el.detPhone.textContent = lead.phone || '—';
    el.detEmail.textContent = lead.email || 'Not provided';
    el.detService.textContent = lead.service || 'General Agency Enquiry';
    el.detPreferred.textContent = lead.preferredContact || 'WhatsApp Chat';
    el.detSource.textContent = lead.sourcePage || '/';
    el.detUtm.textContent = formatUtm(lead);
    el.detMode.textContent = lead.mode || 'local-browser-workspace';
    el.detCreated.textContent = formatDateShort(lead.createdAt);
    el.detMessage.textContent = lead.message || 'No additional brief provided.';

    el.detStatus.value = lead.status;
    el.detAssigned.value = lead.assignedTo || '';
    el.detFollowup.value = lead.followupDate || '';
    el.detNotes.value = lead.notes || '';
  }

  function render() {
    const allLeads = store.getLeads();
    populateServiceFilter(allLeads);
    renderKpis(allLeads);
    const filtered = filterLeads(allLeads);

    if (el.resultCount) {
      el.resultCount.textContent = `Showing ${filtered.length} of ${allLeads.length} lead${allLeads.length === 1 ? '' : 's'}`;
    }

    if (filtered.length === 0) {
      el.emptyState.hidden = false;
      el.emptyState.classList.remove('hidden');
      el.tableBody.innerHTML = '';
      el.cardsWrap.innerHTML = '';
      return;
    }

    el.emptyState.hidden = true;
    el.emptyState.classList.add('hidden');

    el.tableBody.innerHTML = filtered
      .map((lead) => {
        const badgeCls = STATUS_BADGE_MAP[lead.status] || 'ld-badge--new';
        const isSelected = lead.id === selectedId ? 'bg-primary-container/35' : '';
        return `
          <tr class="hover:bg-surface-subtle transition-colors ${isSelected}">
            <td class="py-3 px-4 align-top">
              <div class="font-semibold text-primary-navy">${escapeHtml(lead.name || 'Unnamed')}</div>
              <div class="text-xs text-secondary-text">${escapeHtml(lead.business || lead.phone)}</div>
              <div class="font-mono text-[11px] text-secondary-text">${escapeHtml(lead.phone)}</div>
            </td>
            <td class="py-3 px-3 align-top">
              <div class="text-xs font-medium text-on-surface">${escapeHtml(lead.service)}</div>
              <div class="font-mono text-[11px] text-secondary-text">${escapeHtml(lead.id)}</div>
            </td>
            <td class="py-3 px-3 align-top">
              <div class="font-mono text-xs text-on-surface">${escapeHtml(formatUtm(lead))}</div>
              <div class="text-[11px] text-secondary-text">${escapeHtml(formatDateShort(lead.createdAt))}</div>
            </td>
            <td class="py-3 px-3 align-top text-xs text-secondary-text">
              ${escapeHtml(lead.followupDate || '—')}
            </td>
            <td class="py-3 px-3 align-top">
              <span class="ld-badge ${badgeCls}">${escapeHtml(lead.status)}</span>
            </td>
            <td class="py-3 px-4 align-top text-right">
              <button type="button" data-select-lead="${escapeHtml(lead.id)}" class="px-3 py-1.5 rounded border border-outline bg-surface text-xs font-semibold text-primary hover:border-primary hover:text-primary-navy">Manage</button>
            </td>
          </tr>
        `;
      })
      .join('');

    el.cardsWrap.innerHTML = filtered
      .map((lead) => {
        const badgeCls = STATUS_BADGE_MAP[lead.status] || 'ld-badge--new';
        return `
          <article class="rounded-xl border border-outline-variant bg-surface p-4 flex flex-col gap-2 shadow-sm">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <h3 class="font-headline text-base font-bold text-primary-navy truncate">${escapeHtml(lead.name || 'Unnamed')}</h3>
                <p class="font-mono text-xs text-secondary-text">${escapeHtml(lead.phone)} ${lead.business ? '· ' + escapeHtml(lead.business) : ''}</p>
              </div>
              <span class="ld-badge ${badgeCls} shrink-0">${escapeHtml(lead.status)}</span>
            </div>
            <div class="text-xs text-on-surface"><strong>Service:</strong> ${escapeHtml(lead.service)}</div>
            <div class="font-mono text-[11px] text-secondary-text">Source: ${escapeHtml(formatUtm(lead))} · ${escapeHtml(formatDateShort(lead.createdAt))}</div>
            <div class="flex items-center justify-between pt-2 border-t border-outline-variant/60">
              <span class="text-xs text-secondary-text">Follow-up: ${escapeHtml(lead.followupDate || '—')}</span>
              <button type="button" data-select-lead="${escapeHtml(lead.id)}" class="px-3 py-1.5 rounded bg-primary text-white text-xs font-semibold">Open Details</button>
            </div>
          </article>
        `;
      })
      .join('');

    document.querySelectorAll('[data-select-lead]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectLead(btn.getAttribute('data-select-lead'));
        render();
        if (window.innerWidth < 1024 && el.detForm) {
          el.detForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });

    if (selectedId && !allLeads.some((l) => l.id === selectedId)) {
      selectLead(null);
    } else if (!selectedId && filtered.length > 0) {
      selectLead(filtered[0].id);
    }
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  [el.search, el.filterStatus, el.filterService, el.filterDate, el.filterDueOnly].forEach((ctrl) => {
    if (!ctrl) return;
    ctrl.addEventListener('input', render);
    ctrl.addEventListener('change', render);
  });

  if (el.resetFiltersBtn) {
    el.resetFiltersBtn.addEventListener('click', () => {
      if (el.search) el.search.value = '';
      if (el.filterStatus) el.filterStatus.value = '';
      if (el.filterService) el.filterService.value = '';
      if (el.filterDate) el.filterDate.value = '';
      if (el.filterDueOnly) el.filterDueOnly.checked = false;
      render();
    });
  }

  if (el.duePill && el.filterDueOnly) {
    el.duePill.addEventListener('click', () => {
      el.filterDueOnly.checked = !el.filterDueOnly.checked;
      render();
    });
  }

  if (el.openAddBtn && el.addPanel) {
    el.openAddBtn.addEventListener('click', () => {
      el.addPanel.hidden = false;
      el.addPanel.classList.remove('hidden');
      document.getElementById('ld-add-name')?.focus();
    });
  }
  if (el.closeAddBtn && el.addPanel) {
    el.closeAddBtn.addEventListener('click', () => {
      el.addPanel.hidden = true;
      el.addPanel.classList.add('hidden');
    });
  }

  if (el.addForm) {
    el.addForm.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const name = (document.getElementById('ld-add-name')?.value || '').trim();
      const phone = (document.getElementById('ld-add-phone')?.value || '').trim();
      if (!name || !phone) return;
      const result = await store.recordLead({
        name,
        phone,
        business: document.getElementById('ld-add-business')?.value || '',
        email: document.getElementById('ld-add-email')?.value || '',
        service: document.getElementById('ld-add-service')?.value || 'General Agency Enquiry',
        followupDate: document.getElementById('ld-add-followup')?.value || '',
        message: document.getElementById('ld-add-message')?.value || '',
        sourcePage: window.location.pathname,
        sourceForm: 'manual-workspace-entry'
      });
      if (result && result.lead) {
        selectedId = result.lead.id;
        el.addForm.reset();
        el.addPanel.hidden = true;
        el.addPanel.classList.add('hidden');
        render();
        selectLead(selectedId);
      }
    });
  }

  if (el.detForm) {
    el.detForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      if (!selectedId) return;
      store.updateLead(selectedId, {
        status: el.detStatus.value,
        assignedTo: el.detAssigned.value.trim(),
        followupDate: el.detFollowup.value,
        notes: el.detNotes.value.trim()
      });
      render();
      selectLead(selectedId);
      if (el.detFeedback) {
        el.detFeedback.textContent = 'Lead status and notes saved.';
        el.detFeedback.hidden = false;
        el.detFeedback.classList.remove('hidden');
        window.setTimeout(() => {
          el.detFeedback.hidden = true;
          el.detFeedback.classList.add('hidden');
        }, 2500);
      }
    });
  }

  if (el.detDelete) {
    el.detDelete.addEventListener('click', () => {
      if (!selectedId) return;
      store.deleteLead(selectedId);
      selectedId = null;
      render();
    });
  }

  if (el.exportCsvBtn) {
    el.exportCsvBtn.addEventListener('click', () => {
      const filtered = filterLeads(store.getLeads());
      const csv = store.buildCsv(filtered);
      downloadFile(`bhaav-leads-${new Date().toISOString().slice(0, 10)}.csv`, csv, 'text/csv;charset=utf-8');
    });
  }

  if (el.exportJsonBtn) {
    el.exportJsonBtn.addEventListener('click', () => {
      const filtered = filterLeads(store.getLeads());
      downloadFile(
        `bhaav-leads-${new Date().toISOString().slice(0, 10)}.json`,
        JSON.stringify(filtered, null, 2),
        'application/json;charset=utf-8'
      );
    });
  }

  updateEndpointBanner();
  render();
})();

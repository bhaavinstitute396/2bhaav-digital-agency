import { SMART_INDUSTRIES_CONFIG } from './industriesDiscoveryData.js';

/**
 * Enhances the shared sticky header across all 7 Bhaav Digital Agency pages
 * with a structured Industries Mega-Menu (desktop) and expandable Industries
 * accordion (mobile drawer), while preserving existing navigation routes.
 */
(function initIndustriesMegaMenu() {
  const header = document.querySelector('header');
  const primaryNav = document.querySelector('nav[aria-label="Primary Navigation"]');
  const mobileNav = document.querySelector('#mobile-menu nav[aria-label="Mobile Navigation"]');
  if (!header || !primaryNav) return;

  const isHomePage = window.location.pathname.includes('/home/') || window.location.pathname.includes('01._home');
  const assetPrefix = isHomePage ? '' : '../01._home_bhaav_digital_agency/';
  const getIndustryTargetUrl = (industryId) =>
    `${isHomePage ? '' : '../01._home_bhaav_digital_agency/code.html'}?industry=${encodeURIComponent(industryId)}#smart-industry-discovery`;

  const hasLiquidNavbar = !!document.getElementById('liquid-navbar-mount');
  if (!hasLiquidNavbar && primaryNav) {
    // Inject "Industries" mega-menu trigger right after "Services" link
    const servicesLink = Array.from(primaryNav.querySelectorAll('a')).find((a) =>
      a.textContent.trim() === 'Services'
    );

    const triggerBtn = document.createElement('button');
    triggerBtn.type = 'button';
    triggerBtn.id = 'industries-mega-trigger';
    triggerBtn.className =
      'inline-flex items-center gap-1 font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1 py-1';
    triggerBtn.setAttribute('aria-expanded', 'false');
    triggerBtn.setAttribute('aria-controls', 'industries-mega-panel');
    triggerBtn.innerHTML =
      '<span>Industries</span><span class="material-symbols-outlined text-[18px] transition-transform duration-200" aria-hidden="true">expand_more</span>';

    if (servicesLink && servicesLink.nextSibling) {
      primaryNav.insertBefore(triggerBtn, servicesLink.nextSibling);
    } else {
      primaryNav.appendChild(triggerBtn);
    }

    // Create Desktop Mega-Menu Panel inside <header>
    const megaPanel = document.createElement('div');
    megaPanel.id = 'industries-mega-panel';
    megaPanel.hidden = true;
    megaPanel.setAttribute('role', 'region');
    megaPanel.setAttribute('aria-label', 'Industries Solutions Mega Menu');
    megaPanel.className =
      'hidden absolute inset-x-0 top-full bg-surface border-b border-outline-variant shadow-[0_24px_60px_-20px_rgba(8,11,99,0.22)] z-50';

    const defaultIndustry = SMART_INDUSTRIES_CONFIG[0];

    const itemsHtml = SMART_INDUSTRIES_CONFIG.map(
      (item, idx) => `
      <a
        href="${getIndustryTargetUrl(item.id)}"
        data-mega-industry="${item.id}"
        data-active="${idx === 0 ? 'true' : 'false'}"
        class="group rounded-lg border border-transparent hover:border-primary/30 hover:bg-primary-container/50 p-2.5 flex items-start gap-2.5 transition-colors"
      >
        <span class="w-8 h-8 rounded-md bg-primary-container text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
          <span class="material-symbols-outlined text-[17px]" aria-hidden="true">${item.icon}</span>
        </span>
        <span class="min-w-0">
          <span class="block font-headline text-sm font-bold text-primary-navy group-hover:text-primary leading-snug">${item.name}</span>
          <span class="block font-body text-xs text-secondary-text line-clamp-1 mt-0.5">${item.shortPreview}</span>
        </span>
      </a>
    `
    ).join('');

    megaPanel.innerHTML = `
    <div class="max-w-7xl mx-auto px-gutter-xl py-6 grid grid-cols-12 gap-6 items-start">
      <div class="col-span-8">
        <div class="flex items-center justify-between pb-3 mb-3 border-b border-outline-variant">
          <div>
            <span class="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">Industries We Serve</span>
            <p class="font-body text-xs text-secondary-text mt-0.5">Select your industry to explore matched digital marketing &amp; technology solutions.</p>
          </div>
          <a href="${isHomePage ? '#smart-industry-discovery' : '../01._home_bhaav_digital_agency/code.html#smart-industry-discovery'}" class="font-label text-xs font-semibold text-primary hover:text-primary-navy inline-flex items-center gap-1" data-mega-close>
            <span>Explore All 10 Sectors</span>
            <span class="material-symbols-outlined text-[15px]" aria-hidden="true">arrow_forward</span>
          </a>
        </div>
        <div class="grid grid-cols-2 gap-1.5">
          ${itemsHtml}
        </div>
      </div>

      <div class="col-span-4 rounded-xl border border-outline-variant bg-surface-subtle p-4 flex flex-col gap-3">
        <div class="rounded-lg overflow-hidden aspect-[16/9] bg-primary-navy border border-outline-variant">
          <img id="mega-preview-img" data-src="${assetPrefix}${defaultIndustry.image}" alt="${defaultIndustry.alt}" loading="lazy" decoding="async" class="w-full h-full object-cover transition-opacity duration-200">
        </div>
        <div class="flex flex-col gap-1.5">
          <span id="mega-preview-tag" class="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">${defaultIndustry.number} · ${defaultIndustry.shortTag}</span>
          <h3 id="mega-preview-title" class="font-headline text-lg font-bold text-primary-navy">${defaultIndustry.name}</h3>
          <p id="mega-preview-desc" class="font-body text-xs text-secondary-text leading-relaxed">${defaultIndustry.description}</p>
        </div>
        <div id="mega-preview-services" class="flex flex-wrap gap-1.5">
          ${defaultIndustry.services
            .slice(0, 3)
            .map(
              (srv) =>
                `<span class="px-2 py-0.5 rounded bg-surface border border-outline-variant font-label text-[11px] text-primary-navy">${srv}</span>`
            )
            .join('')}
        </div>
        <a id="mega-preview-cta" href="${getIndustryTargetUrl(defaultIndustry.id)}" class="mt-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-primary text-white font-label text-xs font-semibold hover:bg-primary-navy transition-colors">
          <span>View ${defaultIndustry.name} Solutions</span>
          <span class="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
        </a>
      </div>
    </div>
  `;

    header.appendChild(megaPanel);

    const previewImg = megaPanel.querySelector('#mega-preview-img');
    const previewTag = megaPanel.querySelector('#mega-preview-tag');
    const previewTitle = megaPanel.querySelector('#mega-preview-title');
    const previewDesc = megaPanel.querySelector('#mega-preview-desc');
    const previewServices = megaPanel.querySelector('#mega-preview-services');
    const previewCta = megaPanel.querySelector('#mega-preview-cta');
    const chevronIcon = triggerBtn.querySelector('.material-symbols-outlined');

    function updateMegaPreview(industry) {
      if (!industry) return;
      if (previewImg) {
        previewImg.src = `${assetPrefix}${industry.image}`;
        previewImg.alt = industry.alt;
      }
      if (previewTag) previewTag.textContent = `${industry.number} · ${industry.shortTag}`;
      if (previewTitle) previewTitle.textContent = industry.name;
      if (previewDesc) previewDesc.textContent = industry.description;
      if (previewServices) {
        previewServices.innerHTML = industry.services
          .slice(0, 3)
          .map(
            (srv) =>
              `<span class="px-2 py-0.5 rounded bg-surface border border-outline-variant font-label text-[11px] text-primary-navy">${srv}</span>`
          )
          .join('');
      }
      if (previewCta) {
        previewCta.href = getIndustryTargetUrl(industry.id);
        const labelEl = previewCta.querySelector('span');
        if (labelEl) labelEl.textContent = `View ${industry.name} Solutions`;
        previewCta.setAttribute('data-mega-selected-id', industry.id);
      }
    }

    let closeTimer = null;
    let lastOpenedByHoverAt = 0;

    function openMenu(fromHover = false) {
      window.clearTimeout(closeTimer);
      const wasHidden = megaPanel.hasAttribute('hidden');
      if (previewImg && !previewImg.getAttribute('src') && previewImg.getAttribute('data-src')) {
        previewImg.setAttribute('src', previewImg.getAttribute('data-src'));
      }
      megaPanel.removeAttribute('hidden');
      megaPanel.classList.add('lg:block');
      triggerBtn.setAttribute('aria-expanded', 'true');
      if (chevronIcon) chevronIcon.style.transform = 'rotate(180deg)';
      if (fromHover && wasHidden) {
        lastOpenedByHoverAt = performance.now();
      }
    }

    function closeMenu() {
      window.clearTimeout(closeTimer);
      megaPanel.setAttribute('hidden', '');
      megaPanel.classList.remove('lg:block');
      triggerBtn.setAttribute('aria-expanded', 'false');
      if (chevronIcon) chevronIcon.style.transform = 'rotate(0deg)';
    }

    function scheduleClose() {
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(closeMenu, 160);
    }

    triggerBtn.addEventListener('click', (e) => {
      const isExpanded = triggerBtn.getAttribute('aria-expanded') === 'true';
      if (isExpanded && e.detail > 0 && performance.now() - lastOpenedByHoverAt < 350) {
        return;
      }
      if (isExpanded) closeMenu();
      else openMenu(false);
    });

    triggerBtn.addEventListener('mouseenter', () => openMenu(true));
    triggerBtn.addEventListener('mouseleave', scheduleClose);
    megaPanel.addEventListener('mouseenter', () => openMenu(false));
    megaPanel.addEventListener('mouseleave', scheduleClose);

    megaPanel.querySelectorAll('[data-mega-industry]').forEach((link) => {
      const id = link.getAttribute('data-mega-industry');
      const industry = SMART_INDUSTRIES_CONFIG.find((item) => item.id === id);
      link.addEventListener('mouseenter', () => updateMegaPreview(industry));
      link.addEventListener('focus', () => updateMegaPreview(industry));
      link.addEventListener('click', (e) => {
        closeMenu();
        handleIndustryNavigation(e, id);
      });
    });

    if (previewCta) {
      previewCta.addEventListener('click', (e) => {
        const id = previewCta.getAttribute('data-mega-selected-id') || defaultIndustry.id;
        closeMenu();
        handleIndustryNavigation(e, id);
      });
    }

    megaPanel.querySelectorAll('[data-mega-close]').forEach((el) => {
      el.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
      if (!megaPanel.hasAttribute('hidden') && !header.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !megaPanel.hasAttribute('hidden')) {
        closeMenu();
        triggerBtn.focus();
      }
    });
  }

  function handleIndustryNavigation(e, industryId) {
    if (isHomePage && industryId) {
      const section = document.getElementById('smart-industry-discovery');
      if (section) {
        e.preventDefault();
        window.dispatchEvent(
          new CustomEvent('bhaav:select-industry', {
            detail: { industryId }
          })
        );
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  // Mobile Expandable "Industries" Accordion inside #mobile-menu
  if (mobileNav) {
    const mobileMenuDrawer = document.getElementById('mobile-menu');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileServicesLink = Array.from(mobileNav.querySelectorAll('a')).find(
      (a) => a.textContent.trim() === 'Services'
    );

    const mobileGroup = document.createElement('div');
    mobileGroup.className = 'flex flex-col';

    const mobileAccBtn = document.createElement('button');
    mobileAccBtn.type = 'button';
    mobileAccBtn.id = 'mobile-industries-toggle';
    mobileAccBtn.setAttribute('aria-expanded', 'false');
    mobileAccBtn.setAttribute('aria-controls', 'mobile-industries-list');
    mobileAccBtn.className =
      'w-full px-gutter-sm py-2 rounded text-on-surface hover:bg-surface-subtle font-label text-label-lg flex items-center justify-between cursor-pointer';
    mobileAccBtn.innerHTML =
      '<span>Industries</span><span class="material-symbols-outlined text-[20px]" aria-hidden="true">add</span>';

    const mobileList = document.createElement('div');
    mobileList.id = 'mobile-industries-list';
    mobileList.hidden = true;
    mobileList.className =
      'hidden mt-1 ml-2 pl-3 border-l-2 border-primary/25 flex flex-col gap-1';

    mobileList.innerHTML = SMART_INDUSTRIES_CONFIG.map(
      (item) => `
        <a
          href="${getIndustryTargetUrl(item.id)}"
          data-mobile-industry="${item.id}"
          class="px-2.5 py-2 rounded text-sm font-body text-secondary-text hover:text-primary hover:bg-surface-subtle flex items-center justify-between gap-2"
        >
          <span>${item.number}. ${item.name}</span>
          <span class="material-symbols-outlined text-[15px]" aria-hidden="true">arrow_forward</span>
        </a>
      `
    ).join('');

    mobileGroup.appendChild(mobileAccBtn);
    mobileGroup.appendChild(mobileList);

    if (mobileServicesLink && mobileServicesLink.nextSibling) {
      mobileNav.insertBefore(mobileGroup, mobileServicesLink.nextSibling);
    } else {
      mobileNav.appendChild(mobileGroup);
    }

    const mobileAccIcon = mobileAccBtn.querySelector('.material-symbols-outlined');
    mobileAccBtn.addEventListener('click', () => {
      const hidden = mobileList.hasAttribute('hidden');
      if (hidden) {
        mobileList.removeAttribute('hidden');
        mobileList.classList.remove('hidden');
        mobileAccBtn.setAttribute('aria-expanded', 'true');
        if (mobileAccIcon) mobileAccIcon.textContent = 'remove';
      } else {
        mobileList.setAttribute('hidden', '');
        mobileList.classList.add('hidden');
        mobileAccBtn.setAttribute('aria-expanded', 'false');
        if (mobileAccIcon) mobileAccIcon.textContent = 'add';
      }
    });

    mobileList.querySelectorAll('[data-mobile-industry]').forEach((link) => {
      const id = link.getAttribute('data-mobile-industry');
      link.addEventListener('click', (e) => {
        if (mobileMenuDrawer) mobileMenuDrawer.setAttribute('hidden', '');
        if (mobileMenuToggle) mobileMenuToggle.setAttribute('aria-expanded', 'false');
        handleIndustryNavigation(e, id);
      });
    });
  }
})();

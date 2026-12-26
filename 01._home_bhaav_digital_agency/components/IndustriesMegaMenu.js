/**
 * Lightweight lazy-initializing mobile "Industries" accordion inside #mobile-menu.
 * Defers importing industriesDiscoveryData.js until the mobile drawer toggle is opened,
 * eliminating unused desktop DOM construction and module evaluation on initial load.
 */
(function initIndustriesMobileAccordion() {
  const mobileNav = document.querySelector('#mobile-menu nav[aria-label="Mobile Navigation"]');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  if (!mobileNav) return;

  const isHomePage = window.location.pathname.includes('/home/') || window.location.pathname.includes('01._home');
  const getIndustryTargetUrl = (industryId) =>
    `${isHomePage ? '' : '../01._home_bhaav_digital_agency/code.html'}?industry=${encodeURIComponent(industryId)}#smart-industry-discovery`;

  function handleIndustryNavigation(e, industryId) {
    if (isHomePage && industryId) {
      const section = document.getElementById('smart-industry-discovery');
      if (section) {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent('bhaav:select-industry', { detail: { industryId } }));
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  let built = false;
  async function mountAccordion() {
    if (built) return;
    built = true;
    const { SMART_INDUSTRIES_CONFIG } = await import('./industriesDiscoveryData.js');
    const mobileMenuDrawer = document.getElementById('mobile-menu');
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
    mobileList.className = 'hidden mt-1 ml-2 pl-3 border-l-2 border-primary/25 flex flex-col gap-1';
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

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', mountAccordion, { once: true });
  }
})();

import React from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import htm from 'htm';
import DigitalMarketingHero from './DigitalMarketingHero.js';
import IndustriesAccordion from './IndustriesAccordion.js';
import SmartIndustryDiscovery from './SmartIndustryDiscovery.js';

const html = htm.bind(React.createElement);

function MarketingGrowthIsland() {
  return html`
    <${MotionConfig} reducedMotion="user">
      <${DigitalMarketingHero} />
      <${IndustriesAccordion} />
      <${SmartIndustryDiscovery} />
    </${MotionConfig}>
  `;
}

const mountNode = document.getElementById('digital-marketing-react-root');
if (mountNode) {
  createRoot(mountNode).render(html`<${MarketingGrowthIsland} />`);
}

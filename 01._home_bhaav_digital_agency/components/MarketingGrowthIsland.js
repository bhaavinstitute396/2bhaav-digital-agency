import React from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import htm from 'htm';
import IndustriesAccordion from './IndustriesAccordion.js?v=20261226-5';
import SmartIndustryDiscovery from './SmartIndustryDiscovery.js?v=20261226-5';

const html = htm.bind(React.createElement);

function MarketingGrowthIsland() {
  return html`
    <${MotionConfig} reducedMotion="user">
      <${IndustriesAccordion} />
      <${SmartIndustryDiscovery} />
    </${MotionConfig}>
  `;
}

const mountNode = document.getElementById('digital-marketing-react-root');
if (mountNode) {
  createRoot(mountNode).render(html`<${MarketingGrowthIsland} />`);
}

import React from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import htm from 'htm';
import SmartIndustryDiscovery from './SmartIndustryDiscovery.js?v=20261229-1';

const html = htm.bind(React.createElement);

function MarketingGrowthIsland() {
  return html`
    <${MotionConfig} reducedMotion="user">
      <${SmartIndustryDiscovery} />
    </${MotionConfig}>
  `;
}

const mountNode = document.getElementById('digital-marketing-react-root');
if (mountNode) {
  createRoot(mountNode).render(html`<${MarketingGrowthIsland} />`);
}

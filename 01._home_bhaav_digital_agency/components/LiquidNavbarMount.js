import React from "react";
import { createRoot } from "react-dom/client";
import LiquidNavbar, { NimbusIcons } from "./liquid-glass-navbar.js";

/**
 * Shared Liquid Glass Navbar mounting script used across all 7 Bhaav Digital Agency pages.
 * Automatically detects the active page from URL path and handles tablet compact mode.
 */

const BHAAV_NAV_ITEMS = [
  {
    label: "Home",
    href: "../01._home_bhaav_digital_agency/code.html",
    match: "01._home",
    icon: NimbusIcons.home,
    fx: "glow",
  },
  {
    label: "About Us",
    href: "../02._about_us_bhaav_digital_agency/code.html",
    match: "02._about_us",
    icon: NimbusIcons.about,
    fx: "wave",
  },
  {
    label: "Services",
    href: "../03._services_bhaav_digital_agency/code.html",
    match: "03._services",
    icon: NimbusIcons.services,
    fx: "spin",
  },
  {
    label: "Portfolio",
    href: "../04._portfolio_bhaav_digital_agency/code.html",
    match: "04._portfolio",
    icon: NimbusIcons.portfolio,
    fx: "pop",
  },
  {
    label: "Podcast Studio",
    href: "../05._bhaav_podcast_studio/code.html",
    match: "05._bhaav_podcast_studio",
    icon: NimbusIcons.podcast,
    fx: "drop",
  },
  {
    label: "GST Business Services",
    href: "../06._gst_business_services/code.html",
    match: "06._gst_business_services",
    icon: NimbusIcons.gst,
    fx: "pop",
  },
  {
    label: "Contact Us",
    href: "../07._contact_us_bhaav_digital_agency/code.html",
    match: "07._contact_us",
    icon: NimbusIcons.contact,
    fx: "plane",
  },
];

function detectActiveIndex(fallbackIdx) {
  const path = window.location.pathname || "";
  const idx = BHAAV_NAV_ITEMS.findIndex((item) => path.includes(item.match));
  return idx !== -1 ? idx : fallbackIdx;
}

function BhaavLiquidNavbarApp({ initialActive }) {
  const [compact, setCompact] = React.useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 1024 : false,
  );
  const [activeIdx, setActiveIdx] = React.useState(() => detectActiveIndex(initialActive));

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setCompact(mq.matches);
    sync();
    if (mq.addEventListener) mq.addEventListener("change", sync);
    else mq.addListener(sync);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", sync);
      else mq.removeListener(sync);
    };
  }, []);

  return React.createElement(LiquidNavbar, {
    items: BHAAV_NAV_ITEMS,
    active: activeIdx,
    onChange: (idx) => setActiveIdx(idx),
    tone: "light",
    compact,
    sound: false,
    ariaLabel: "Primary Navigation",
  });
}

const mountNode = document.getElementById("liquid-navbar-mount");
if (mountNode) {
  const fallbackIdx = parseInt(mountNode.getAttribute("data-active-index") || "0", 10) || 0;
  createRoot(mountNode).render(React.createElement(BhaavLiquidNavbarApp, { initialActive: fallbackIdx }));
}

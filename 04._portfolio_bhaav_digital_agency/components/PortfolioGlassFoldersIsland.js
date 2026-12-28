import React from "react";
import { createRoot } from "react-dom/client";
import GlassFolder from "./glass-folder-cards.js";

/**
 * Mounts the Bhaav Digital Agency GlassFolder Portfolio Showcase on the
 * Portfolio page only. Includes existing genuine portfolio projects plus
 * Navjyoti Steel, The Plum Cottage, PIOR Beverages, and Evans Healthcare.
 */

const BHAAV_ART = {
  nwi: {
    style: "streak",
    colors: ["#F4F8FC", "#D9E8FF", "#087FE5", "#080B63", "#00B8E6", "#F4F8FC"],
    scale: 0.72,
    warp: 1.5,
    angle: -0.58,
    gloss: 0.22,
    veins: 0,
  },
  tailor: {
    style: "marble",
    colors: ["#EEF0FF", "#C0D4F8", "#0047B8", "#080B63", "#FF5A1F", "#F4F8FC"],
    scale: 0.68,
    warp: 2.6,
    angle: -0.4,
    gloss: 0.28,
    veins: 0.12,
  },
  shivi: {
    style: "streak",
    colors: ["#FFFFFF", "#EBF1FF", "#00B8E6", "#0047B8", "#080B63", "#DFF4FF"],
    scale: 0.7,
    warp: 1.6,
    angle: 0.42,
    gloss: 0.24,
    veins: 0,
  },
  bhaav: {
    style: "marble",
    colors: ["#F4F8FC", "#DFF4FF", "#087FE5", "#080B63", "#FF5A1F", "#FFFFFF"],
    scale: 0.66,
    warp: 2.9,
    angle: 0.75,
    gloss: 0.3,
    veins: 0.15,
  },
  navjyoti: {
    style: "marble",
    colors: ["#080B63", "#101A4E", "#0047B8", "#D9E8FF", "#FF5A1F", "#F4F8FC"],
    scale: 0.68,
    warp: 2.4,
    angle: -0.45,
    gloss: 0.32,
    veins: 0.18,
  },
  plum: {
    style: "streak",
    colors: ["#F4F8FC", "#DFF4FF", "#00B8E6", "#0047B8", "#080B63", "#EBF1FF"],
    scale: 0.74,
    warp: 1.5,
    angle: 0.36,
    gloss: 0.22,
    veins: 0,
  },
  pior: {
    style: "marble",
    colors: ["#F4F8FC", "#EBF1FF", "#087FE5", "#00B8E6", "#080B63", "#FF5A1F"],
    scale: 0.7,
    warp: 2.2,
    angle: -0.6,
    gloss: 0.25,
    veins: 0.08,
  },
  evans: {
    style: "streak",
    colors: ["#FFFFFF", "#EBF1FF", "#087FE5", "#00B8E6", "#080B63", "#F4F8FC"],
    scale: 0.72,
    warp: 1.4,
    angle: 0.5,
    gloss: 0.2,
    veins: 0,
  },
  banjara: {
    style: "marble",
    colors: ["#FFFFFF", "#EBF1FF", "#087FE5", "#080B63", "#FF5A1F", "#F4F8FC"],
    scale: 0.7,
    warp: 2.3,
    angle: -0.48,
    gloss: 0.26,
    veins: 0.1,
  },
};

function getFolderWidth(viewportWidth) {
  if (viewportWidth < 380) return 280;
  if (viewportWidth < 640) return 300;
  if (viewportWidth < 1024) return 310;
  return 336;
}

function triggerPortfolioPreview(item) {
  if (!item) return;
  if (item.embedUrl && typeof window.openPortfolioMediaLightbox === "function") {
    window.openPortfolioMediaLightbox({
      type: "embed",
      embedUrl: item.embedUrl,
      externalUrl: item.externalUrl || "",
      title: item.previewTitle || item.name,
      category: item.previewCategory || "Instagram Reel",
      description: item.previewDescription || "",
      counter: item.counter || "REEL",
    });
    return;
  }
  if (item.videoSrc && typeof window.openPortfolioMediaLightbox === "function") {
    window.openPortfolioMediaLightbox({
      type: "video",
      src: item.videoSrc,
      poster: item.image || "",
      title: item.previewTitle || item.name,
      category: item.previewCategory || "Video Production",
      description: item.previewDescription || "",
      counter: item.counter || "Media",
    });
    return;
  }
  const fullImg = item.previewImage || item.image;
  if (fullImg && typeof window.openPortfolioMediaLightbox === "function") {
    window.openPortfolioMediaLightbox({
      type: "image",
      src: fullImg,
      alt: item.alt || item.name,
      title: item.previewTitle || item.name,
      category: item.previewCategory || "Project Deliverable",
      description: item.previewDescription || "",
      counter: item.counter || "Preview",
    });
    return;
  }
  if (item.targetSelector) {
    const target = document.querySelector(item.targetSelector);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
}

const PROJECT_FOLDERS = [
  // --- 4 Newly Added Real Client Projects ---
  {
    id: "folder-navjyoti-steel",
    label: "Navjyoti Steel",
    meta: "Hardware & E-Commerce",
    websiteUrl: "https://navjyotisteel.com/",
    services: [
      "Website Development",
      "E-commerce Development",
      "Social Media Management",
    ],
    tone: "light",
    art: BHAAV_ART.navjyoti,
    seed: 19,
    labelPlacement: "bottom-left",
    appearDelay: 0,
    files: [
      {
        name: "Live Website Preview",
        meta: "Desktop · Visit Site ↗",
        image: "images/portfolio/navjyoti-steel/desktop-home.webp",
        href: "https://navjyotisteel.com/",
        alt: "Navjyoti Steel desktop website homepage preview",
      },
      {
        name: "Mobile Storefront View",
        meta: "390px · Responsive UI",
        image: "images/portfolio/navjyoti-steel/mobile-home.webp",
        alt: "Navjyoti Steel mobile website view showing branding and navigation",
        previewTitle: "NAVJYOTI STEEL — Mobile Experience",
        previewCategory: "Website & E-Commerce",
        previewDescription:
          "Responsive mobile interface built for Delhi architectural hardware wholesaler Navjyoti Steel (Divij).",
        counter: "01 / 04",
      },
      {
        name: "SS U-Profile Catalog",
        meta: "E-Commerce · Product",
        image: "images/portfolio/navjyoti-steel/stainless-u-profile.webp",
        alt: "Stainless Steel U-Profile architectural finishes product photo from Navjyoti Steel",
        previewTitle: "Stainless Steel U-Profile Finishes",
        previewCategory: "Product Visual",
        previewDescription:
          "Metallic finish range featured across Navjyoti Steel's hardware catalog and digital campaigns.",
        counter: "02 / 04",
      },
      {
        name: "Glass Door Handle Range",
        meta: "Hardware · Catalog",
        image: "images/portfolio/navjyoti-steel/glass-door-handle.webp",
        alt: "Durable Stainless Steel Glass Push-Pull H-Shape Door Handles from Navjyoti Steel",
        previewTitle: "Architectural Glass Door Handles",
        previewCategory: "E-Commerce Product",
        previewDescription:
          "Stainless steel push-pull door hardware product photography integrated in the online catalog.",
        counter: "03 / 04",
      },
    ],
    menu: [
      {
        label: "Visit navjyotisteel.com",
        onSelect: () => window.open("https://navjyotisteel.com/", "_blank", "noopener,noreferrer"),
      },
      {
        label: "Inspect Desktop Screenshot",
        onSelect: () =>
          triggerPortfolioPreview({
            image: "images/portfolio/navjyoti-steel/desktop-home.webp",
            alt: "Navjyoti Steel homepage desktop capture",
            previewTitle: "NAVJYOTI STEEL",
            previewCategory: "Website & E-Commerce",
            previewDescription:
              "Delivered Website Development, E-commerce Development, and Social Media Management for Navjyoti Steel.",
            counter: "DESKTOP",
          }),
      },
      {
        label: "Inspect Brand Logo",
        onSelect: () =>
          triggerPortfolioPreview({
            image: "images/portfolio/navjyoti-steel/logo.webp",
            alt: "Navjyoti Steel Divij brand logo",
            previewTitle: "NAVJYOTI STEEL — Brand Identity",
            previewCategory: "Brand Logo",
            previewDescription: "Official NJ Divij brand mark for Navjyoti Steel.",
            counter: "LOGO",
          }),
      },
    ],
  },
  {
    id: "folder-the-plum-cottage",
    label: "The Plum Cottage",
    meta: "Hospitality · Mukteshwar",
    websiteUrl: "https://www.theplum.co.in/",
    services: [
      "Website Development",
      "Social Media Management",
    ],
    tone: "light",
    art: BHAAV_ART.plum,
    seed: 23,
    labelPlacement: "bottom-left",
    appearDelay: 90,
    files: [
      {
        name: "Live Website Preview",
        meta: "Desktop · Visit Site ↗",
        image: "images/portfolio/the-plum-cottage/desktop-home.webp",
        href: "https://www.theplum.co.in/",
        alt: "The Plum Cottage Mukteshwar resort desktop website preview",
      },
      {
        name: "Mobile Resort Booking UI",
        meta: "390px · Responsive",
        image: "images/portfolio/the-plum-cottage/mobile-home.webp",
        alt: "The Plum Cottage mobile website screenshot with reservation navigation",
        previewTitle: "THE PLUM COTTAGE — Mobile UI",
        previewCategory: "Website Development",
        previewDescription:
          "Mobile-ready resort experience with reservation access, room gallery, and dining highlights in Mukteshwar.",
        counter: "01 / 04",
      },
      {
        name: "Mukteshwar Peaks View",
        meta: "Hospitality · Photo",
        image: "images/portfolio/the-plum-cottage/mukteshwar-peaks.webp",
        alt: "Himalayan mountain panorama view featured on The Plum Cottage website",
        previewTitle: "THE PLUM COTTAGE — Scenic Vista",
        previewCategory: "Property Visual",
        previewDescription:
          "Panoramic Kumaon & Himalayan view imagery showcased on The Plum Cottage website and social channels.",
        counter: "02 / 04",
      },
      {
        name: "Cottage Stay & Suites",
        meta: "Interior · Gallery",
        image: "images/portfolio/the-plum-cottage/cottage-gallery-1.webp",
        alt: "Mountain-facing sitting area and cottage suite at The Plum Cottage Mukteshwar",
        previewTitle: "THE PLUM COTTAGE — Cottage Suite",
        previewCategory: "Resort Gallery",
        previewDescription:
          "Guest accommodation seating overlooking forested hills at The Plum Cottage, Mukteshwar.",
        counter: "03 / 04",
      },
    ],
    menu: [
      {
        label: "Visit theplum.co.in",
        onSelect: () => window.open("https://www.theplum.co.in/", "_blank", "noopener,noreferrer"),
      },
      {
        label: "Inspect Desktop Screenshot",
        onSelect: () =>
          triggerPortfolioPreview({
            image: "images/portfolio/the-plum-cottage/desktop-home.webp",
            alt: "The Plum Cottage homepage screenshot",
            previewTitle: "THE PLUM COTTAGE",
            previewCategory: "Hospitality Website",
            previewDescription:
              "Delivered Website Development and Social Media Management for The Plum Cottage in Mukteshwar.",
            counter: "DESKTOP",
          }),
      },
      {
        label: "Inspect Resort Brand Logo",
        onSelect: () =>
          triggerPortfolioPreview({
            image: "images/portfolio/the-plum-cottage/logo.webp",
            alt: "The Plum Cottage official brand logo",
            previewTitle: "THE PLUM COTTAGE — Brand Mark",
            previewCategory: "Hospitality Branding",
            previewDescription: "Official logo displayed in the resort navigation bar.",
            counter: "LOGO",
          }),
      },
    ],
  },
  {
    id: "folder-pior-beverages",
    label: "PIOR Beverages",
    meta: "Beverage Brand · Web & SMM",
    websiteUrl: "https://piorbeverages.com/",
    services: [
      "Website Development",
      "Social Media Management",
    ],
    tone: "light",
    art: BHAAV_ART.pior,
    seed: 31,
    labelPlacement: "bottom-left",
    appearDelay: 180,
    files: [
      {
        name: "Live Website Preview",
        meta: "Desktop · Visit Site ↗",
        image: "images/portfolio/pior-beverages/desktop-home.webp",
        href: "https://piorbeverages.com/",
        alt: "PIOR Water & Beverages desktop website homepage preview",
      },
      {
        name: "Mobile Storefront UI",
        meta: "390px · Responsive Web",
        image: "images/portfolio/pior-beverages/mobile-home.webp",
        alt: "PIOR Beverages mobile website view showing branding and water bottle lineup",
        previewTitle: "PIOR BEVERAGES — Mobile Experience",
        previewCategory: "Website & Social Media",
        previewDescription:
          "Responsive website design and brand presentation delivered for PIOR Water & Beverages (piorbeverages.com).",
        counter: "01 / 02",
      },
      {
        name: "Services & Scope",
        meta: "Web · Social Media",
        targetSelector: "#folder-card-pior-beverages",
      },
      {
        name: "Enquire Similar Project",
        meta: "Request Brief",
        href: "../07._contact_us_bhaav_digital_agency/code.html#enquiry-form",
      },
    ],
    menu: [
      {
        label: "Visit piorbeverages.com",
        onSelect: () => window.open("https://piorbeverages.com/", "_blank", "noopener,noreferrer"),
      },
      {
        label: "Inspect Desktop Screenshot",
        onSelect: () =>
          triggerPortfolioPreview({
            image: "images/portfolio/pior-beverages/desktop-home.webp",
            alt: "PIOR Water & Beverages homepage desktop capture",
            previewTitle: "PIOR BEVERAGES",
            previewCategory: "Website & Social Media Management",
            previewDescription:
              "Delivered Website Development and Social Media Management for PIOR Water & Beverages.",
            counter: "DESKTOP",
          }),
      },
      {
        label: "Inspect Mobile Screenshot",
        onSelect: () =>
          triggerPortfolioPreview({
            image: "images/portfolio/pior-beverages/mobile-home.webp",
            alt: "PIOR Water & Beverages homepage mobile capture",
            previewTitle: "PIOR BEVERAGES — Mobile UI",
            previewCategory: "Responsive Web Design",
            previewDescription: "Mobile viewport preview of piorbeverages.com.",
            counter: "MOBILE",
          }),
      },
      {
        label: "Request Brand Presentation",
        onSelect: () => {
          window.location.href = "../07._contact_us_bhaav_digital_agency/code.html#enquiry-form";
        },
      },
    ],
  },
  {
    id: "folder-evans-healthcare",
    label: "Evans Healthcare",
    meta: "Healthcare · Website",
    websiteUrl: "https://evanshealthcare.in/",
    services: [
      "Website Development",
    ],
    tone: "light",
    art: BHAAV_ART.evans,
    seed: 37,
    labelPlacement: "bottom-left",
    appearDelay: 270,
    files: [
      {
        name: "Live Website Preview",
        meta: "Desktop · Visit Site ↗",
        image: "images/portfolio/evans-healthcare/desktop-home.webp",
        href: "https://evanshealthcare.in/",
        alt: "Evans Healthcare India Pvt Ltd desktop website homepage preview",
      },
      {
        name: "Mobile Website View",
        meta: "390px · Responsive UI",
        image: "images/portfolio/evans-healthcare/mobile-home.webp",
        alt: "Evans Healthcare mobile website view showing branding and pharmaceutical hero",
        previewTitle: "EVANS HEALTHCARE — Mobile Experience",
        previewCategory: "Website Development",
        previewDescription:
          "Corporate healthcare website built for Evans Healthcare India Private Limited in Delhi (evanshealthcare.in).",
        counter: "01 / 02",
      },
      {
        name: "Services Delivered",
        meta: "Website Development",
        targetSelector: "#folder-card-evans-healthcare",
      },
      {
        name: "Enquire Healthcare Web",
        meta: "Request Brief",
        href: "../07._contact_us_bhaav_digital_agency/code.html#enquiry-form",
      },
    ],
    menu: [
      {
        label: "Visit evanshealthcare.in",
        onSelect: () => window.open("https://evanshealthcare.in/", "_blank", "noopener,noreferrer"),
      },
      {
        label: "Inspect Desktop Screenshot",
        onSelect: () =>
          triggerPortfolioPreview({
            image: "images/portfolio/evans-healthcare/desktop-home.webp",
            alt: "Evans Healthcare homepage desktop capture",
            previewTitle: "EVANS HEALTHCARE",
            previewCategory: "Website Development",
            previewDescription:
              "Delivered corporate Website Development for Evans Healthcare India Private Limited.",
            counter: "DESKTOP",
          }),
      },
      {
        label: "Inspect Mobile Screenshot",
        onSelect: () =>
          triggerPortfolioPreview({
            image: "images/portfolio/evans-healthcare/mobile-home.webp",
            alt: "Evans Healthcare homepage mobile capture",
            previewTitle: "EVANS HEALTHCARE — Mobile UI",
            previewCategory: "Responsive Web Design",
            previewDescription: "Mobile viewport preview of evanshealthcare.in.",
            counter: "MOBILE",
          }),
      },
      {
        label: "Request Similar Website",
        onSelect: () => {
          window.location.href = "../07._contact_us_bhaav_digital_agency/code.html#enquiry-form";
        },
      },
    ],
  },
  {
    id: "folder-anil-banjara-dwarka",
    label: "Banjara Market Dwarka Sector 7",
    meta: "Handicraft & Decor · @anil_banjara_dwarka_sec_7",
    websiteUrl: "https://sites.google.com/view/banjara-market-dwarka?usp=sharing",
    links: [
      {
        label: "Visit Website",
        href: "https://sites.google.com/view/banjara-market-dwarka?usp=sharing",
        primary: true,
      },
      {
        label: "View Instagram",
        href: "https://www.instagram.com/anil_banjara_dwarka_sec_7/",
      },
      {
        label: "View Google Business Profile",
        href: "https://share.google/lDez3nt3yv2XLinuI",
      },
    ],
    services: [
      "Meta Ads Management",
      "Google Ads Management",
      "Social Media Management",
      "Website Development",
      "Website Management",
    ],
    tone: "light",
    art: BHAAV_ART.banjara,
    seed: 43,
    labelPlacement: "bottom-left",
    appearDelay: 320,
    files: [
      {
        name: "Storefront Signage",
        meta: "Photo · Dwarka Sec 7",
        image: "images/portfolio/anil-banjara-dwarka/thumbnails/store-front-owner-thumb.webp",
        alt: "Banjara Market Dwarka Sector 7 entrance banner signage",
        previewImage: "images/portfolio/anil-banjara-dwarka/photos/store-front-owner.webp",
        previewTitle: "Banjara Market Dwarka Sector 7 — Storefront",
        previewCategory: "Google Business Profile Photo",
        previewDescription:
          "Genuine entrance signage at C-229, Main Rd, Dada Dev Colony, Sector 7 Dwarka, New Delhi 110077.",
        counter: "01 / 04",
      },
      {
        name: "Buddha & Decor Reel ▶",
        meta: "Instagram Reel · Embed",
        image: "images/portfolio/anil-banjara-dwarka/thumbnails/reel-preview-thumb-1.webp",
        alt: "Buddha statue and home decor Reel preview from Banjara Market Dwarka Sector 7",
        embedUrl: "https://www.instagram.com/reel/DhZfC8iTfeo/embed/",
        externalUrl: "https://www.instagram.com/anil_banjara_dwarka_sec_7/reel/DhZfC8iTfeo/",
        previewTitle: "Banjara Market Dwarka Sector 7 — Decor Reel",
        previewCategory: "Instagram Reel · Official Embed",
        previewDescription:
          "Authorized Instagram Reel preview highlighting handcrafted decor, mirrors, and furniture at @anil_banjara_dwarka_sec_7.",
        counter: "REEL · EMBED",
      },
      {
        name: "Handcrafted Owl Decor",
        meta: "Photo · Product",
        image: "images/portfolio/anil-banjara-dwarka/thumbnails/home-decor-collection-1-thumb.webp",
        alt: "Handcrafted black and gold owl home decor showpiece from Banjara Market Dwarka",
        previewImage: "images/portfolio/anil-banjara-dwarka/photos/home-decor-collection-1.webp",
        previewTitle: "Home Decor Collection — Owl Trio Showpiece",
        previewCategory: "Product Photography · GBP",
        previewDescription:
          "Product photograph featured in the Google Business Profile gallery for Banjara Market Dwarka Sector 7.",
        counter: "03 / 04",
      },
      {
        name: "Official Website View",
        meta: "Visit Website ↗",
        image: "images/portfolio/anil-banjara-dwarka/screenshots/desktop-website-home.webp",
        href: "https://sites.google.com/view/banjara-market-dwarka?usp=sharing",
        alt: "Banjara Market Dwarka Sector 7 official website desktop screenshot",
      },
    ],
    menu: [
      {
        label: "Play Settee & Stools Reel",
        onSelect: () =>
          triggerPortfolioPreview({
            embedUrl: "https://www.instagram.com/reel/DhCQflNTcgP/embed/",
            externalUrl: "https://www.instagram.com/anil_banjara_dwarka_sec_7/reel/DhCQflNTcgP/",
            previewTitle: "3-Seater Settee Bench & Wooden Stools — Reel",
            previewCategory: "Instagram Reel · Official Embed",
            previewDescription:
              "Reel from @anil_banjara_dwarka_sec_7 showcasing settee benches, stools, cushions, and wall decor.",
            counter: "REEL · EMBED",
          }),
      },
      {
        label: "View Interior Ceramic Aisle",
        onSelect: () =>
          triggerPortfolioPreview({
            image: "images/portfolio/anil-banjara-dwarka/photos/market-interior-display.webp",
            previewTitle: "Market Interior — Ceramic & Decor Display",
            previewCategory: "Store Interior · GBP",
            previewDescription:
              "Inside display of ceramic tableware, planters, cushions, and decor showcased across social campaigns.",
            counter: "INTERIOR",
          }),
      },
      {
        label: "View Krishna Sculpture Photo",
        onSelect: () =>
          triggerPortfolioPreview({
            image: "images/portfolio/anil-banjara-dwarka/photos/home-decor-collection-2.webp",
            previewTitle: "Handcrafted Krishna Peacock Sculpture",
            previewCategory: "Product Photography · GBP",
            previewDescription:
              "Authentic decorative sculpture photo from Banjara Market Dwarka Sector 7.",
            counter: "PHOTO",
          }),
      },
      {
        label: "View Mobile Website UI",
        onSelect: () =>
          triggerPortfolioPreview({
            image: "images/portfolio/anil-banjara-dwarka/screenshots/mobile-website-home.webp",
            previewTitle: "Mobile Website Preview (390px)",
            previewCategory: "Website Development",
            previewDescription:
              "Mobile view of sites.google.com/view/banjara-market-dwarka.",
            counter: "MOBILE UI",
          }),
      },
      {
        label: "View Instagram Profile ↗",
        onSelect: () =>
          window.open("https://www.instagram.com/anil_banjara_dwarka_sec_7/", "_blank", "noopener,noreferrer"),
      },
      {
        label: "Open Google Business Profile ↗",
        onSelect: () => window.open("https://share.google/lDez3nt3yv2XLinuI", "_blank", "noopener,noreferrer"),
      },
    ],
  },

  // --- Existing Verified Portfolio Folders (Preserved) ---
  {
    id: "folder-nwi-homes",
    label: "NWI Homes",
    meta: "Website · Interiors",
    services: ["Website Development", "Responsive UI"],
    tone: "light",
    art: BHAAV_ART.nwi,
    seed: 7,
    labelPlacement: "bottom-left",
    appearDelay: 0,
    files: [
      {
        name: "Homepage Showcase",
        meta: "WEBP · 4:3 UI",
        image: "images/optimized/image_1.webp",
        alt: "NWI Homes Modular Kitchen, Wardrobe and Interior Solutions Website",
        previewTitle: "NWI HOMES",
        previewCategory: "Website Development",
        previewDescription:
          "Modular Kitchen, Wardrobe and Interior Solutions Website designed to present product craftsmanship clearly and convert homeowner enquiries.",
        counter: "01 / 02",
      },
      {
        name: "Interior Gallery View",
        meta: "Desktop & Tablet",
        image: "../01._home_bhaav_digital_agency/images/optimized/image_2.webp",
        alt: "NWI Homes interior showcase featured on Bhaav Digital Agency homepage",
        previewTitle: "NWI HOMES — Showreel Card",
        previewCategory: "Responsive Web UI",
        previewDescription:
          "Craftsmanship showcase section paired with structured enquiry capture for modular kitchens and wardrobes.",
        counter: "02 / 02",
      },
      {
        name: "Project Scope & Brief",
        meta: "Enquiry Funnel",
        targetSelector: "#nwi-homes",
      },
    ],
    menu: [
      {
        label: "Inspect Project Image",
        onSelect: () =>
          triggerPortfolioPreview({
            image: "images/optimized/image_1.webp",
            previewTitle: "NWI HOMES",
            previewCategory: "Website Development",
            previewDescription:
              "Modular Kitchen, Wardrobe and Interior Solutions Website designed to present product craftsmanship clearly and convert homeowner enquiries.",
            counter: "01 / 01",
          }),
      },
      {
        label: "Jump to Case Card",
        onSelect: () => {
          const el = document.getElementById("nwi-homes");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        },
      },
      {
        label: "Request Similar Website",
        onSelect: () => {
          window.location.href = "../07._contact_us_bhaav_digital_agency/code.html#enquiry-form";
        },
      },
    ],
  },
  {
    id: "folder-bs-tailor",
    label: "B.S. Tailor Advocate",
    meta: "Legal Practice · Web",
    services: ["Website Development", "Legal Structure"],
    tone: "light",
    art: BHAAV_ART.tailor,
    seed: 14,
    labelPlacement: "bottom-left",
    appearDelay: 90,
    files: [
      {
        name: "Advocate Portal UI",
        meta: "WEBP · 4:3 UI",
        image: "images/optimized/image_2.webp",
        alt: "B.S. Tailor Professional Advocate Website",
        previewTitle: "B.S. TAILOR ADVOCATE",
        previewCategory: "Website Development",
        previewDescription:
          "Professional Advocate Website crafted to communicate legal expertise, practice areas, and trustworthy client consultation booking.",
        counter: "01 / 02",
      },
      {
        name: "Chamber Showcase",
        meta: "Consultation UI",
        image: "../01._home_bhaav_digital_agency/images/optimized/image_3.webp",
        alt: "B.S. Tailor Advocate consultation layout visual",
        previewTitle: "B.S. TAILOR — Consultation Interface",
        previewCategory: "Legal Content Structure",
        previewDescription:
          "Structured legal practice pages and direct consultation enquiry experience.",
        counter: "02 / 02",
      },
      {
        name: "Legal Content Architecture",
        meta: "Practice Scope",
        targetSelector: "#bs-tailor",
      },
    ],
    menu: [
      {
        label: "Inspect Project Image",
        onSelect: () =>
          triggerPortfolioPreview({
            image: "images/optimized/image_2.webp",
            previewTitle: "B.S. TAILOR ADVOCATE",
            previewCategory: "Website Development",
            previewDescription:
              "Professional Advocate Website crafted to communicate legal expertise, practice areas, and trustworthy client consultation booking.",
            counter: "01 / 01",
          }),
      },
      {
        label: "Jump to Case Card",
        onSelect: () => {
          const el = document.getElementById("bs-tailor");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        },
      },
      {
        label: "Request Similar Website",
        onSelect: () => {
          window.location.href = "../07._contact_us_bhaav_digital_agency/code.html#enquiry-form";
        },
      },
    ],
  },
  {
    id: "folder-shivi-solutions",
    label: "Shivi Business Solutions",
    meta: "Advisory & GST · Web",
    services: ["Business Website", "Consultation Forms"],
    tone: "light",
    art: BHAAV_ART.shivi,
    seed: 21,
    labelPlacement: "bottom-left",
    appearDelay: 180,
    files: [
      {
        name: "Advisory Platform UI",
        meta: "WEBP · 4:3 UI",
        image: "images/optimized/image_3.webp",
        alt: "Shivi Business Solutions Business Website",
        previewTitle: "SHIVI BUSINESS SOLUTIONS",
        previewCategory: "Business Solutions",
        previewDescription:
          "Business Website engineered to organize advisory offerings clearly and support direct corporate consultation requests.",
        counter: "01 / 02",
      },
      {
        name: "Compliance Desk Visual",
        meta: "GST & Audit UI",
        image: "../06._gst_business_services/images/optimized/image_1.webp",
        alt: "Business compliance and GST financial consultancy desk visual",
        previewTitle: "SHIVI BUSINESS SOLUTIONS — Advisory Desk",
        previewCategory: "Service Architecture",
        previewDescription:
          "Structured presentation for corporate compliance, registration, and strategic consulting workflows.",
        counter: "02 / 02",
      },
      {
        name: "Consultation Architecture",
        meta: "Service Funnel",
        targetSelector: "#shivi-solutions",
      },
    ],
    menu: [
      {
        label: "Inspect Project Image",
        onSelect: () =>
          triggerPortfolioPreview({
            image: "images/optimized/image_3.webp",
            previewTitle: "SHIVI BUSINESS SOLUTIONS",
            previewCategory: "Business Solutions",
            previewDescription:
              "Business Website engineered to organize advisory offerings clearly and support direct corporate consultation requests.",
            counter: "01 / 01",
          }),
      },
      {
        label: "Jump to Case Card",
        onSelect: () => {
          const el = document.getElementById("shivi-solutions");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        },
      },
      {
        label: "Explore GST Services",
        onSelect: () => {
          window.location.href = "../06._gst_business_services/code.html";
        },
      },
    ],
  },
  {
    id: "folder-bhaav-institute",
    label: "Bhaav Institute & Studio",
    meta: "Reels · Podcast · Brand",
    websiteUrl: "https://www.youtube.com/watch?v=VQzWma6SGX4",
    websiteLabel: "Watch Featured Podcast",
    services: ["Video Production", "Podcast Studio", "Social Reels"],
    tone: "light",
    art: BHAAV_ART.bhaav,
    seed: 29,
    labelPlacement: "bottom-left",
    appearDelay: 270,
    files: [
      {
        name: "Studio Reel 01 — Conversation",
        meta: "MP4 · 9:16 Reel",
        image: "../05._bhaav_podcast_studio/videos/thumbnails/podcast-reel-1.webp",
        videoSrc: "../05._bhaav_podcast_studio/videos/optimized/podcast-reel-1.mp4",
        alt: "Bhaav Institute podcast conversation Instagram Reel preview",
        previewTitle: "Bhaav Podcast Studio — Reel 01",
        previewCategory: "Instagram Reel · 9:16",
        previewDescription:
          "Vertical dual-camera podcast edit filmed and produced at Bhaav Podcast Studio, Paschim Vihar, New Delhi.",
        counter: "REEL 01",
      },
      {
        name: "Job Cut ya Job Creator?",
        meta: "MP4 · 9:16 Reel",
        image: "../05._bhaav_podcast_studio/videos/thumbnails/podcast-reel-2.webp",
        videoSrc: "../05._bhaav_podcast_studio/videos/optimized/podcast-reel-2.mp4",
        alt: "Job Cut ya Job Creator podcast reel produced by Bhaav Institute",
        previewTitle: "Job Cut ya Job Creator? — Reel 02",
        previewCategory: "Instagram Reel · 9:16",
        previewDescription:
          "Short-form commentary highlight cut with kinetic bilingual captions from @bhaavinstitutedigital_agency.",
        counter: "REEL 02",
      },
      {
        name: "BTS Podcast Shoot Day",
        meta: "MP4 · 9:16 Reel",
        image: "../05._bhaav_podcast_studio/videos/thumbnails/podcast-reel-3.webp",
        videoSrc: "../05._bhaav_podcast_studio/videos/optimized/podcast-reel-3.mp4",
        alt: "Behind the scenes podcast shoot reel at Bhaav studio",
        previewTitle: "Behind the Scenes — Studio Reel 03",
        previewCategory: "Studio Production · 9:16",
        previewDescription:
          "Behind-the-scenes lighting, dual-mic setup, and multi-camera shoot day inside Bhaav Podcast Studio.",
        counter: "REEL 03",
      },
      {
        name: "Featured YouTube Podcast",
        meta: "YouTube · 16:9",
        image: "https://i.ytimg.com/vi/VQzWma6SGX4/hqdefault.jpg",
        href: "https://www.youtube.com/watch?v=VQzWma6SGX4",
        alt: "Featured YouTube Podcast Production by Bhaav Podcast Studio",
      },
    ],
    menu: [
      {
        label: "Open Podcast Studio",
        onSelect: () => {
          window.location.href = "../05._bhaav_podcast_studio/code.html";
        },
      },
      {
        label: "Watch on YouTube",
        onSelect: () => {
          window.open("https://www.youtube.com/watch?v=VQzWma6SGX4", "_blank", "noopener,noreferrer");
        },
      },
      {
        label: "Visit @bhaavinstitutedigital_agency",
        onSelect: () => {
          window.open(
            "https://www.instagram.com/bhaavinstitutedigital_agency/",
            "_blank",
            "noopener,noreferrer",
          );
        },
      },
    ],
  },
];

function PortfolioGlassFoldersShowcase() {
  const [openFolderId, setOpenFolderId] = React.useState(() => {
    const pending = typeof window !== "undefined" ? window.__bhaavPendingFolderOpen : null;
    if (typeof window !== "undefined") window.__bhaavPendingFolderOpen = null;
    return pending || null;
  });
  const [folderWidth, setFolderWidth] = React.useState(() =>
    typeof window === "undefined" ? 336 : getFolderWidth(window.innerWidth),
  );

  React.useEffect(() => {
    const onResize = () => {
      setFolderWidth(getFolderWidth(window.innerWidth));
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return React.createElement(
    "div",
    { className: "flex flex-col items-center gap-gutter-xl" },
    React.createElement(
      "div",
      {
        className:
          "w-full max-w-[1160px] mx-auto flex flex-wrap justify-center items-start gap-x-8 lg:gap-x-10 gap-y-16 md:gap-y-20 pt-4 pb-6",
      },
      PROJECT_FOLDERS.map((folder) =>
        React.createElement(
          "div",
          {
            key: folder.id,
            id: "folder-card-" + folder.id.replace(/^folder-/, ""),
            className: "flex flex-col items-center gap-3",
            style: { width: folderWidth },
          },
          React.createElement(GlassFolder, {
            label: folder.label,
            meta: folder.meta,
            tone: folder.tone,
            art: folder.art,
            seed: folder.seed,
            files: folder.files,
            action: "more",
            menu: folder.menu,
            labelPlacement: folder.labelPlacement,
            width: folderWidth,
            appear: true,
            appearDelay: folder.appearDelay,
            open: openFolderId === folder.id,
            onOpenChange: (next) => setOpenFolderId(next ? folder.id : null),
            onFileSelect: (file) => {
              if (!file.href) triggerPortfolioPreview(file);
            },
          }),
          // Project Services & Visit Website CTA Bar (separate from folder open action)
          React.createElement(
            "div",
            {
              className:
                "w-full flex flex-col items-center justify-between gap-2.5 pt-1 text-center min-h-[84px]",
            },
            folder.services && folder.services.length
              ? React.createElement(
                  "div",
                  {
                    className: "flex flex-wrap items-center justify-center gap-1.5",
                    "aria-label": folder.label + " services delivered",
                  },
                  folder.services.map((srv) =>
                    React.createElement(
                      "span",
                      {
                        key: srv,
                        className:
                          "px-2.5 py-0.5 rounded-full bg-surface-subtle border border-outline-variant font-label text-[11px] font-medium text-primary-navy",
                      },
                      srv,
                    ),
                  ),
                )
              : null,
            Array.isArray(folder.links) && folder.links.length
              ? React.createElement(
                  "div",
                  { className: "flex flex-wrap items-center justify-center gap-2 pt-0.5" },
                  folder.links.map((lnk) =>
                    React.createElement(
                      "a",
                      {
                        key: lnk.href,
                        href: lnk.href,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className:
                          "bm-ihb bm-ihb--compact relative inline-flex items-center justify-center overflow-hidden rounded-full px-3.5 py-2 font-label text-xs font-semibold",
                      },
                      React.createElement(
                        "span",
                        { className: "bm-ihb-base relative z-10 inline-flex items-center gap-2" },
                        React.createElement("span", {
                          className: "bm-ihb-dot w-2.5 h-2.5 rounded-full bg-primary shrink-0",
                          "aria-hidden": "true",
                        }),
                        React.createElement("span", { className: "bm-ihb-text" }, lnk.label),
                      ),
                      React.createElement(
                        "span",
                        {
                          className:
                            "bm-ihb-hover absolute inset-0 z-10 flex items-center justify-center gap-1.5 opacity-0 pointer-events-none text-white",
                          "aria-hidden": "true",
                        },
                        React.createElement("span", null, lnk.label),
                        React.createElement(
                          "span",
                          { className: "material-symbols-outlined text-[14px]", "aria-hidden": "true" },
                          "open_in_new",
                        ),
                      ),
                    ),
                  ),
                )
              : folder.websiteUrl
              ? React.createElement(
                  "a",
                  {
                    href: folder.websiteUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className:
                      "bm-ihb bm-ihb--compact relative inline-flex items-center justify-center overflow-hidden rounded-full px-4 py-2 font-label text-label-sm font-semibold",
                  },
                  React.createElement(
                    "span",
                    { className: "bm-ihb-base relative z-10 inline-flex items-center gap-2" },
                    React.createElement("span", {
                      className: "bm-ihb-dot w-2.5 h-2.5 rounded-full bg-primary shrink-0",
                      "aria-hidden": "true",
                    }),
                    React.createElement("span", { className: "bm-ihb-text" }, folder.websiteLabel || "Visit Website"),
                  ),
                  React.createElement(
                    "span",
                    {
                      className:
                        "bm-ihb-hover absolute inset-0 z-10 flex items-center justify-center gap-1.5 opacity-0 pointer-events-none text-white",
                      "aria-hidden": "true",
                    },
                    React.createElement("span", null, folder.websiteLabel || "Visit Website"),
                    React.createElement(
                      "span",
                      { className: "material-symbols-outlined text-[15px]", "aria-hidden": "true" },
                      "open_in_new",
                    ),
                  ),
                )
              : null,
          ),
        ),
      ),
    ),
    React.createElement(
      "p",
      {
        className:
          "font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-secondary-text text-center",
      },
      "Click or tap any folder to fan out deliverables · Use Visit Website to open live client sites in a new tab",
    ),
  );
}

const mountNode = document.getElementById("portfolio-glass-folders-root");
if (mountNode) {
  createRoot(mountNode).render(React.createElement(PortfolioGlassFoldersShowcase));
}

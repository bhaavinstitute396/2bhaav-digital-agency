export const DIGITAL_MARKETING_SERVICES = [
  {
    id: 'seo-search',
    number: '01',
    title: 'SEO & Search Marketing',
    shortTag: 'Organic Search & GEO',
    description:
      'Technical SEO, generative search readiness (GEO), structured keyword architecture, and authority building engineered to capture high-intent search demand.',
    platforms: ['Google Search Console', 'SEMrush', 'Ahrefs', 'GA4'],
    icon: 'search',
    pastelGradient:
      'linear-gradient(135deg, rgba(243, 232, 255, 0.96) 0%, rgba(226, 213, 253, 0.92) 100%)',
    borderColor: 'rgba(196, 181, 253, 0.85)',
    inkColor: '#1E1145',
    mutedColor: '#4C3B78',
    accentBg: '#6D28D9',
    accentSoft: 'rgba(109, 40, 217, 0.12)',
    uiWidgets: [
      { label: 'Core Search & GEO', status: 'Indexed' },
      { label: 'Site Architecture', status: 'Schema Ready' }
    ]
  },
  {
    id: 'social-media',
    number: '02',
    title: 'Social Media Marketing',
    shortTag: 'Brand & Community Growth',
    description:
      'Consistent editorial calendars, short-form reels, and executive LinkedIn positioning designed to turn daily attention into measurable brand recall.',
    platforms: ['Instagram', 'LinkedIn', 'YouTube', 'Meta Business Suite'],
    icon: 'share',
    pastelGradient:
      'linear-gradient(135deg, rgba(220, 252, 236, 0.96) 0%, rgba(190, 246, 221, 0.92) 100%)',
    borderColor: 'rgba(110, 231, 183, 0.85)',
    inkColor: '#0A3324',
    mutedColor: '#245E48',
    accentBg: '#047857',
    accentSoft: 'rgba(4, 120, 87, 0.12)',
    uiWidgets: [
      { label: 'Content Calendar', status: 'Scheduled' },
      { label: 'Short-Form Reels', status: 'Multi-Channel' }
    ]
  },
  {
    id: 'google-ads',
    number: '03',
    title: 'Google Ads',
    shortTag: 'High-Intent Acquisition',
    description:
      'Targeted Search, Shopping, Performance Max, and YouTube campaigns built around strict keyword intent, ad-to-landing alignment, and clean conversion tracking.',
    platforms: ['Google Ads', 'Performance Max', 'Tag Manager', 'Looker Studio'],
    icon: 'ads_click',
    pastelGradient:
      'linear-gradient(135deg, rgba(224, 242, 254, 0.96) 0%, rgba(186, 230, 253, 0.92) 100%)',
    borderColor: 'rgba(125, 211, 252, 0.85)',
    inkColor: '#0B2B46',
    mutedColor: '#24537A',
    accentBg: '#0369A1',
    accentSoft: 'rgba(3, 105, 161, 0.12)',
    uiWidgets: [
      { label: 'Search & Shopping', status: 'Active Bidding' },
      { label: 'Conversion Tagging', status: 'GA4 Synced' }
    ]
  },
  {
    id: 'meta-ads',
    number: '04',
    title: 'Meta Ads',
    shortTag: 'Full-Funnel Social Paid',
    description:
      'Conversion-driven Facebook and Instagram campaigns combining creative split testing, Conversions API tracking, and dynamic audience retargeting.',
    platforms: ['Meta Ads Manager', 'Instagram Ads', 'Conversions API', 'Catalogs'],
    icon: 'campaign',
    pastelGradient:
      'linear-gradient(135deg, rgba(252, 231, 243, 0.96) 0%, rgba(251, 207, 232, 0.92) 100%)',
    borderColor: 'rgba(249, 168, 212, 0.85)',
    inkColor: '#48102E',
    mutedColor: '#7A2E57',
    accentBg: '#BE185D',
    accentSoft: 'rgba(190, 24, 93, 0.12)',
    uiWidgets: [
      { label: 'Creative Testing', status: 'A/B Variants' },
      { label: 'Server Tracking', status: 'CAPI Active' }
    ]
  },
  {
    id: 'content-marketing',
    number: '05',
    title: 'Content Marketing',
    shortTag: 'Editorial & Storytelling',
    description:
      'Long-form guides, product landing copy, video scripts, and visual storytelling assets designed to educate decision-makers and build lasting credibility.',
    platforms: ['Editorial CMS', 'YouTube Studio', 'Canva & Figma', 'Notion'],
    icon: 'edit_note',
    pastelGradient:
      'linear-gradient(135deg, rgba(255, 237, 213, 0.96) 0%, rgba(254, 215, 170, 0.92) 100%)',
    borderColor: 'rgba(253, 186, 116, 0.85)',
    inkColor: '#472107',
    mutedColor: '#7C4218',
    accentBg: '#C2410C',
    accentSoft: 'rgba(194, 65, 12, 0.12)',
    uiWidgets: [
      { label: 'Pillar Guides', status: 'Conversion Copy' },
      { label: 'Visual Briefs', status: 'Brand Aligned' }
    ]
  },
  {
    id: 'marketing-automation',
    number: '06',
    title: 'Marketing Automation',
    shortTag: 'CRM & Lead Workflows',
    description:
      'Automated WhatsApp Business API sequences, instant lead routing, lifecycle email nurturing, and CRM integrations that keep every enquiry moving.',
    platforms: ['WhatsApp API', 'HubSpot', 'Zoho CRM', 'Zapier'],
    icon: 'hub',
    pastelGradient:
      'linear-gradient(135deg, rgba(224, 231, 255, 0.96) 0%, rgba(199, 210, 254, 0.92) 100%)',
    borderColor: 'rgba(165, 180, 252, 0.85)',
    inkColor: '#19184B',
    mutedColor: '#3A3A7A',
    accentBg: '#3730A3',
    accentSoft: 'rgba(55, 48, 163, 0.12)',
    uiWidgets: [
      { label: 'WhatsApp Follow-up', status: 'Automated' },
      { label: 'CRM Lead Pipeline', status: 'Live Sync' }
    ]
  }
];

export const INDUSTRIES_DATA = [
  {
    id: 'logistics',
    title: 'Logistics',
    tag: 'Supply Chain & B2B Freight',
    description:
      'Digital strategies that improve brand visibility, generate business enquiries and connect logistics companies with potential clients.',
    image: 'images/optimized/industry-logistics.webp',
    alt: 'Modern automated logistics and freight distribution hub with cargo trucks and shipping containers'
  },
  {
    id: 'travel-hospitality',
    title: 'Travel & Hospitality',
    tag: 'Resorts, Tours & Destinations',
    description:
      'Build stronger travel brands through engaging content, search visibility and targeted advertising campaigns.',
    image: 'images/optimized/industry-travel.webp',
    alt: 'Luxury modern boutique hotel lounge and coastal infinity pool terrace at golden hour'
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    tag: 'Industrial & Distributor Networks',
    description:
      'Help manufacturers reach distributors, generate qualified B2B leads and strengthen their digital presence.',
    image: 'images/optimized/industry-manufacturing.webp',
    alt: 'Precision automated manufacturing plant with industrial robotics and clean engineering lines'
  },
  {
    id: 'automotive',
    title: 'Automotive',
    tag: 'Dealerships & Mobility Brands',
    description:
      'Drive customer engagement, dealership enquiries and product awareness through performance-driven marketing.',
    image: 'images/optimized/industry-automotive.webp',
    alt: 'Sleek modern electric sedan displayed inside a sunlit architectural glass automotive showroom'
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    tag: 'Clinics, Hospitals & Specialists',
    description:
      'Build digital visibility, improve patient discovery and establish trust through informative marketing.',
    image: 'images/optimized/industry-healthcare.webp',
    alt: 'Bright modern healthcare consultation center and digital diagnostics clinic interior'
  },
  {
    id: 'education',
    title: 'Education',
    tag: 'Universities, Institutes & EdTech',
    description:
      'Generate student enquiries, improve course visibility and create effective admission-focused marketing campaigns.',
    image: 'images/optimized/industry-education.webp',
    alt: 'Contemporary university campus library and collaborative digital learning studio'
  }
];

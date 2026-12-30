/**
 * Bhaav Digital Agency — Central Analytics, Verification & Endpoint Placeholder Config
 * ------------------------------------------------------------------------------------
 * All external tracking IDs remain intentionally empty until the business owner confirms
 * and approves exact property/pixel IDs and updates Content-Security-Policy in vercel.json.
 *
 * CSP Checklist before enabling any live external tag in vercel.json:
 * - GA4 / GTM: add https://www.googletagmanager.com (script-src, connect-src) &
 *   https://www.google-analytics.com https://region1.google-analytics.com (connect-src, img-src)
 * - Meta Pixel: add https://connect.facebook.net (script-src) & https://www.facebook.com (connect-src, img-src)
 * - Lead Backend Endpoint: add your HTTPS endpoint origin to connect-src in vercel.json
 *   or set window.BHAAV_LEAD_ENDPOINT = 'https://your-api.example.com/leads'
 */
(function initBhaavTrackingConfig() {
  if (typeof window === 'undefined') return;

  const existing = window.BHAAV_TRACKING_CONFIG || {};
  window.BHAAV_TRACKING_CONFIG = {
    // External tags stay inactive when empty — zero third-party network beacons fired.
    ga4MeasurementId: existing.ga4MeasurementId || '',
    gtmContainerId: existing.gtmContainerId || '',
    metaPixelId: existing.metaPixelId || '',

    // Search engine verification tokens (confirmed pending external console ownership proof).
    gscVerificationToken: existing.gscVerificationToken || '',
    bingVerificationToken: existing.bingVerificationToken || '',

    // Optional live backend lead API endpoint (HTTPS URL). Empty = honest local browser workspace mode.
    leadEndpoint:
      (typeof window.BHAAV_LEAD_ENDPOINT === 'string' && window.BHAAV_LEAD_ENDPOINT.trim()) ||
      existing.leadEndpoint ||
      '',

    // Local browser workspace storage & UTM session attribution keys.
    localWorkspaceKey: 'bhaav_agency_leads_v1',
    attributionSessionKey: 'bhaav_attribution_v1'
  };
})();

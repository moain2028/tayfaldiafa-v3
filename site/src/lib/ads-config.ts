// Google Ads / GA4 tracking IDs — PUBLIC values (they appear in the page source anyway), not secrets.
// Leave '' until the Tayf Google Ads account exists. Then fill from:
//   Google Ads → Goals → Conversions → (action) → Tag setup → "Use Google tag" → send_to = 'AW-XXXXXXXXX/abcDEF123'
// gtagId = 'AW-XXXXXXXXX' (or a GA4 'G-XXXX'; Ads conversions still need the AW- labels below).
// Build env vars PUBLIC_GTAG_ID / PUBLIC_GADS_WA / PUBLIC_GADS_CALL / PUBLIC_GADS_EMAIL override these if set.
// Guide: docs/marketing/google-ads/04-tracking.md
export const ADS = {
  gtagId: '',
  wa: '',     // WhatsApp click conversion
  call: '',   // tel: click conversion (site)
  email: '',  // mailto: click conversion (secondary)
} as const;

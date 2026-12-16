export const seoConfig = {
  "GA4_ID": "PASTE_STUDIO_GA4_ID_HERE",
  "CLARITY_ID": "PASTE_STUDIO_CLARITY_ID_HERE",
  "BING_VERIFICATION_CODE": "PASTE_STUDIO_BING_VERIFICATION_CODE_HERE",
  "GBP_URL": "PASTE_STUDIO_GBP_URL_HERE",
  "PHONE": "PASTE_STUDIO_PHONE_HERE",
  "APPLE_MAPS_URL": "PASTE_STUDIO_APPLE_MAPS_URL_HERE",
  "YELP_URL": "PASTE_STUDIO_YELP_URL_HERE",
  "BBB_URL": "PASTE_STUDIO_BBB_URL_HERE",
  "CLUTCH_URL": "PASTE_STUDIO_CLUTCH_URL_HERE",
  "DESIGNRUSH_URL": "PASTE_STUDIO_DESIGNRUSH_URL_HERE",
  "TRUSTPILOT_URL": "PASTE_STUDIO_TRUSTPILOT_URL_HERE",
  "REAL_REVIEWS": "PASTE_STUDIO_REAL_REVIEWS_HERE"
} as const;
export const isSet = (v: string) => Boolean(v && !v.startsWith('PASTE_') && !['SKIP','NONE','NOT_LIVE_YET'].includes(v));
export const analyticsEnabled = isSet(seoConfig.GA4_ID) || isSet(seoConfig.CLARITY_ID);
export const analyticsOrigins = [
 ...(isSet(seoConfig.GA4_ID) ? ['https://www.googletagmanager.com','https://www.google-analytics.com','https://region1.google-analytics.com'] : []),
 ...(isSet(seoConfig.CLARITY_ID) ? ['https://www.clarity.ms','https://scripts.clarity.ms','https://*.clarity.ms','https://c.bing.com'] : []),
];

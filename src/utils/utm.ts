export interface UTMTrackingData {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  placement: string;
  utm_adgroup: string;
  matchtype: string;
  utm_device: string;
  gclid: string;
  gad_campaignid: string;
  gad_source: string;
  gbraid: string;
  fbclid: string;
  landing_page_url: string;
  referrer: string;
}

export const UTM_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "placement",
  "utm_adgroup",
  "matchtype",
  "utm_device",
  "gclid",
  "gad_campaignid",
  "gad_source",
  "gbraid",
  "fbclid"
];

const STORAGE_KEY = "marvell_utm_tracking";

let cachedTrackingData: UTMTrackingData | null = null;

export function captureUTMParams(): UTMTrackingData {
  if (typeof window === "undefined") {
    return {
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
      utm_content: "",
      utm_term: "",
      placement: "",
      utm_adgroup: "",
      matchtype: "",
      utm_device: "",
      gclid: "",
      gad_campaignid: "",
      gad_source: "",
      gbraid: "",
      fbclid: "",
      landing_page_url: "",
      referrer: ""
    };
  }

  const urlParams = new URLSearchParams(window.location.search);
  const urlData: Record<string, string> = {};

  UTM_PARAMS.forEach(param => {
    urlData[param] = urlParams.get(param) || "";
  });

  const hasUrlUtms = Object.values(urlData).some(val => val.trim() !== "");

  // Load existing saved attribution from session/local storage if available
  let savedData: Partial<UTMTrackingData> = {};
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
    if (saved) {
      savedData = JSON.parse(saved);
    }
  } catch (e) {
    // Ignore read errors
  }

  // Combine: URL params take precedence if present, otherwise fall back to saved storage data
  const trackingData: UTMTrackingData = {
    utm_source: urlData.utm_source || savedData.utm_source || "",
    utm_medium: urlData.utm_medium || savedData.utm_medium || "",
    utm_campaign: urlData.utm_campaign || savedData.utm_campaign || "",
    utm_content: urlData.utm_content || savedData.utm_content || "",
    utm_term: urlData.utm_term || savedData.utm_term || "",
    placement: urlData.placement || savedData.placement || "",
    utm_adgroup: urlData.utm_adgroup || savedData.utm_adgroup || "",
    matchtype: urlData.matchtype || savedData.matchtype || "",
    utm_device: urlData.utm_device || savedData.utm_device || "",
    gclid: urlData.gclid || savedData.gclid || "",
    gad_campaignid: urlData.gad_campaignid || savedData.gad_campaignid || "",
    gad_source: urlData.gad_source || savedData.gad_source || "",
    gbraid: urlData.gbraid || savedData.gbraid || "",
    fbclid: urlData.fbclid || savedData.fbclid || "",
    landing_page_url: hasUrlUtms ? window.location.href : (savedData.landing_page_url || window.location.href),
    referrer: typeof document !== "undefined" ? (document.referrer || savedData.referrer || "") : ""
  };

  cachedTrackingData = trackingData;

  try {
    const serialized = JSON.stringify(trackingData);
    sessionStorage.setItem(STORAGE_KEY, serialized);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (e) {
    // Ignore storage write errors
  }

  return trackingData;
}

export function getUTMParams(): Record<string, string> {
  const tracking = cachedTrackingData || captureUTMParams();
  return {
    utm_source: tracking.utm_source,
    utm_medium: tracking.utm_medium,
    utm_campaign: tracking.utm_campaign,
    utm_content: tracking.utm_content,
    utm_term: tracking.utm_term,
    placement: tracking.placement,
    utm_adgroup: tracking.utm_adgroup,
    matchtype: tracking.matchtype,
    utm_device: tracking.utm_device,
    gclid: tracking.gclid,
    gad_campaignid: tracking.gad_campaignid,
    gad_source: tracking.gad_source,
    gbraid: tracking.gbraid,
    fbclid: tracking.fbclid,
    landing_page_url: tracking.landing_page_url,
    referrer: tracking.referrer
  };
}

export function getTrackingData(): UTMTrackingData {
  return cachedTrackingData || captureUTMParams();
}

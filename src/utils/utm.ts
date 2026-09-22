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
  const data: Record<string, string> = {};

  UTM_PARAMS.forEach(param => {
    data[param] = urlParams.get(param) || "";
  });

  const hasUrlUtms = Object.values(data).some(val => val.trim() !== "");

  if (hasUrlUtms) {
    const trackingData: UTMTrackingData = {
      utm_source: data.utm_source || "",
      utm_medium: data.utm_medium || "",
      utm_campaign: data.utm_campaign || "",
      utm_content: data.utm_content || "",
      utm_term: data.utm_term || "",
      placement: data.placement || "",
      utm_adgroup: data.utm_adgroup || "",
      matchtype: data.matchtype || "",
      utm_device: data.utm_device || "",
      gclid: data.gclid || "",
      gad_campaignid: data.gad_campaignid || "",
      gad_source: data.gad_source || "",
      gbraid: data.gbraid || "",
      fbclid: data.fbclid || "",
      landing_page_url: window.location.href,
      referrer: typeof document !== "undefined" ? document.referrer || "" : ""
    };

    cachedTrackingData = trackingData;

    try {
      const serialized = JSON.stringify(trackingData);
      sessionStorage.setItem(STORAGE_KEY, serialized);
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (e) {
      // Ignore storage errors
    }

    return trackingData;
  }

  if (cachedTrackingData) {
    return cachedTrackingData;
  }

  // Check if we already stored attribution in sessionStorage or localStorage from previous page in session
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      const hasSavedUtms = UTM_PARAMS.some(param => parsed[param] && parsed[param].trim() !== "");
      if (hasSavedUtms) {
        cachedTrackingData = parsed;
        return parsed;
      }
    }
  } catch (e) {
    // Ignore storage read errors
  }

  const trackingData: UTMTrackingData = {
    utm_source: data.utm_source || "",
    utm_medium: data.utm_medium || "",
    utm_campaign: data.utm_campaign || "",
    utm_content: data.utm_content || "",
    utm_term: data.utm_term || "",
    placement: data.placement || "",
    utm_adgroup: data.utm_adgroup || "",
    matchtype: data.matchtype || "",
    utm_device: data.utm_device || "",
    gclid: data.gclid || "",
    gad_campaignid: data.gad_campaignid || "",
    gad_source: data.gad_source || "",
    gbraid: data.gbraid || "",
    fbclid: data.fbclid || "",
    landing_page_url: window.location.href,
    referrer: typeof document !== "undefined" ? document.referrer || "" : ""
  };

  cachedTrackingData = trackingData;

  // Persist so subsequent page navigations keep original campaign attribution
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

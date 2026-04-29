export const UTM_PARAMS = [
  "utm_source", "utm_medium", "utm_campaign", "utm_content",
  "utm_term", "placement", "utm_adgroup", "matchtype", "utm_device"
];

let utmData: Record<string, string> | null = null;

export function captureUTMParams() {
  if (utmData) return utmData; // Capture once on page load
  
  utmData = {};
  const urlParams = new URLSearchParams(window.location.search);
  UTM_PARAMS.forEach(param => {
    utmData![param] = urlParams.get(param) || "";
  });
  return utmData;
}

export function getUTMParams() {
  return utmData || captureUTMParams();
}

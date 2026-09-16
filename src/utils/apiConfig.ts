/**
 * Global API Configuration
 * Determines the correct backend API base URL for local development,
 * preview environments, and custom domain deployments (such as admissions.marvelleducation.com).
 */

export const DEFAULT_PROD_BACKEND_URL = "https://ais-pre-ettpovkl7tec4noj2virqk-765736395261.asia-southeast1.run.app";

export function getApiBaseUrl(): string {
  // 1. Explicit environment variable configuration
  const envUrl = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL)
    ? String(import.meta.env.VITE_API_BASE_URL).trim().replace(/\/+$/, '')
    : '';

  if (envUrl) {
    return envUrl;
  }

  // 2. Runtime host detection
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname || '';

    // When deployed on the static custom domain (admissions.marvelleducation.com) or static hosts,
    // NEVER send requests to the static domain /api/otp - route directly to the production Cloud Run backend
    if (
      hostname.includes('marvelleducation.com') ||
      hostname.includes('vercel.app') ||
      hostname.includes('netlify.app') ||
      hostname.includes('pages.dev')
    ) {
      return DEFAULT_PROD_BACKEND_URL;
    }

    // In AI Studio preview, localhost, or direct Cloud Run runtime, use relative root paths
    return '';
  }

  return '';
}

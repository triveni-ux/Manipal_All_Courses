/**
 * Global API Configuration
 * Determines the backend API base URL for client-side API requests.
 */

export function getApiBaseUrl(): string {
  // If running in the browser, always use same-origin relative paths ("")
  // so all requests (/api/otp/*, /api/leadsquared/*) target the current active server
  // (localhost, ais-dev, or production domain) without CORS or cross-origin failures.
  if (typeof window !== 'undefined') {
    const envUrl = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL)
      ? String(import.meta.env.VITE_API_BASE_URL).trim().replace(/\/+$/, '')
      : '';

    // Only use an external API URL if it was explicitly configured and is NOT an internal
    // Cloud Run preview/dev container URL (which breaks cross-origin in preview environments).
    if (envUrl) {
      try {
        const parsed = new URL(envUrl);
        if (
          parsed.origin === window.location.origin ||
          window.location.hostname.includes('.run.app') ||
          parsed.hostname.includes('.run.app') ||
          window.location.hostname === 'localhost' ||
          parsed.hostname === 'localhost'
        ) {
          return '';
        }
        return envUrl;
      } catch {
        return '';
      }
    }

    return '';
  }

  return '';
}

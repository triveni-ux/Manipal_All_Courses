/**
 * Global API Configuration
 * Determines the backend API base URL for client-side API requests.
 */

export function getApiBaseUrl(): string {
  // 1. If an explicit custom API backend URL is provided via environment variable
  if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL) {
    const envUrl = String(import.meta.env.VITE_API_BASE_URL).trim().replace(/\/+$/, '');
    if (envUrl) {
      return envUrl;
    }
  }

  // 2. Default to same-origin relative path ("")
  // This automatically routes to:
  // - Vercel serverless functions (/api/*) when deployed on admissions.marvelleducation.com
  // - Express server (/api/*) when running in local development or AI Studio preview
  return '';
}

/**
 * Global API Configuration
 * Determines the backend API base URL for client-side API requests.
 */

export const DEFAULT_PROD_BACKEND_URL = "https://ais-pre-ettpovkl7tec4noj2virqk-765736395261.asia-southeast1.run.app";

export function getApiBaseUrl(): string {
  // 1. Explicit environment variable if configured in Vercel or build environment
  if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL) {
    const envUrl = String(import.meta.env.VITE_API_BASE_URL).trim().replace(/\/+$/, '');
    if (envUrl) {
      return envUrl;
    }
  }

  // 2. Runtime host detection
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname || '';

    // In local development, AI Studio preview iframes, or Cloud Run container itself, use relative path
    if (
      !hostname ||
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname.startsWith('192.168.') ||
      hostname.endsWith('.local') ||
      hostname.includes('run.app') ||
      hostname.includes('googleusercontent.com') ||
      hostname.includes('ai.studio') ||
      hostname.includes('web.app') ||
      hostname.includes('firebaseapp.com')
    ) {
      return '';
    }

    // In external production (e.g. admissions.marvelleducation.com, Vercel), route to Cloud Run backend
    return DEFAULT_PROD_BACKEND_URL;
  }

  return DEFAULT_PROD_BACKEND_URL;
}

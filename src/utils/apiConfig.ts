/**
 * Global API Configuration
 * Determines the backend API base URL.
 * Automatically uses relative paths when running inside Cloud Run (.run.app) or localhost
 * to prevent cross-origin fetch failures between dev and shared instances.
 */

export function getApiBaseUrl(): string {
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname || '';
    // When inside AI Studio dev/preview (.run.app) or local development, always use relative path
    if (hostname.endsWith('.run.app') || hostname === 'localhost' || hostname === '127.0.0.1') {
      return '';
    }
  }

  if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL) {
    const envUrl = String(import.meta.env.VITE_API_BASE_URL).trim().replace(/\/+$/, '');
    if (envUrl) {
      return envUrl;
    }
  }

  return '';
}

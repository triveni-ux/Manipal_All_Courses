/**
 * Global API Configuration
 * Returns same-origin relative API path for all frontend requests.
 * All API requests (/api/otp/*, /api/leadsquared/*) are handled via same-origin relative paths,
 * which are proxied to the backend via vercel.json in production or handled directly by the server.
 */

export function getApiBaseUrl(): string {
  return '';
}

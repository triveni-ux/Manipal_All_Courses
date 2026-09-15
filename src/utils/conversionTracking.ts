/**
 * Google Ads & Analytics Conversion Tracking Utility
 * Handles dataLayer pushes for:
 * 1. Form Submissions (conversion_lead_form)
 * 2. WhatsApp Clicks (conversion_whatsapp)
 * 3. Call / Phone Clicks (conversion_call)
 */

export type ConversionAction = 'form_submit' | 'whatsapp_click' | 'call_click';

export interface ConversionDetails {
  course?: string;
  university?: string;
  form_trigger?: string;
  phone_number?: string;
  leadId?: string;
  [key: string]: any;
}

export function trackConversion(action: ConversionAction, details: ConversionDetails = {}) {
  if (typeof window === 'undefined') return;

  const dataLayer = ((window as any).dataLayer = (window as any).dataLayer || []);

  const eventMap: Record<ConversionAction, string> = {
    form_submit: 'conversion_lead_form',
    whatsapp_click: 'conversion_whatsapp',
    call_click: 'conversion_call'
  };

  const eventName = eventMap[action];

  // 1. Push to Google Tag Manager dataLayer
  const payload = {
    event: eventName,
    conversion_action: action,
    page_location: window.location.href,
    page_path: window.location.pathname,
    page_title: document.title,
    timestamp: new Date().toISOString(),
    ...details
  };

  dataLayer.push(payload);

  // 2. Direct gtag dispatch if gtag is initialized
  if (typeof (window as any).gtag === 'function') {
    (window as any).gtag('event', eventName, {
      event_category: 'Lead Generation',
      event_label: details.course || 'Online MBA Marketing',
      value: action === 'form_submit' ? 10 : 5,
      ...details
    });
  }

  // 3. Fallback console log in development
  if (process.env.NODE_ENV !== 'production') {
    console.log(`[Conversion Tracking] ${eventName}:`, payload);
  }
}

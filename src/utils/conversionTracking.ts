/**
 * Google Ads & Analytics Conversion Tracking Utility
 * Handles dataLayer pushes for:
 * 1. Form Submissions (conversion_lead_form)
 * 2. WhatsApp Clicks (conversion_whatsapp)
 * 3. Call / Phone Clicks (conversion_call)
 * 4. Google Ads Enhanced Conversions for Leads (form submitted with leadsUserData)
 */

export type ConversionAction = 'form_submit' | 'whatsapp_click' | 'call_click';

export interface ConversionDetails {
  course?: string;
  university?: string;
  form_trigger?: string;
  phone_number?: string;
  phone?: string;
  email?: string;
  leadId?: string;
  [key: string]: any;
}

/**
 * Formats phone number to E.164 standard with country code (+91 for India 10-digit numbers)
 */
export function formatE164Phone(phone: string): string {
  if (!phone) return '';
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) {
    return `+91${digits}`;
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+${digits}`;
  }
  if (phone.trim().startsWith('+')) {
    return `+${digits}`;
  }
  return digits ? `+${digits}` : '';
}

/**
 * Pushes Google Ads Enhanced Conversions for Leads event to window.dataLayer
 * Event name: "form submitted"
 * Variable paths: leadsUserData.email, leadsUserData.phone_number
 */
export function pushEnhancedLeadConversion(email?: string, phone?: string) {
  if (typeof window === 'undefined') return;

  const emailValue = (email || '').trim().toLowerCase();
  const phoneValue = formatE164Phone(phone || '');

  if (!emailValue && !phoneValue) return;

  const dataLayer = ((window as any).dataLayer = (window as any).dataLayer || []);

  const enhancedPayload = {
    event: 'form submitted',
    leadsUserData: {
      email: emailValue,
      phone_number: phoneValue
    }
  };

  dataLayer.push(enhancedPayload);

  if (process.env.NODE_ENV !== 'production') {
    console.log('[Enhanced Conversions] Pushed form submitted event:', enhancedPayload);
  }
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

  // Extract raw email and phone so they are NOT attached as standard GA4 event parameters
  const { email, phone, phone_number, ...cleanDetails } = details;

  // 1. Push to Google Tag Manager dataLayer
  const payload = {
    event: eventName,
    conversion_action: action,
    page_location: window.location.href,
    page_path: window.location.pathname,
    page_title: document.title,
    timestamp: new Date().toISOString(),
    ...cleanDetails
  };

  dataLayer.push(payload);

  // 2. Direct gtag dispatch if gtag is initialized
  if (typeof (window as any).gtag === 'function') {
    (window as any).gtag('event', eventName, {
      event_category: 'Lead Generation',
      event_label: cleanDetails.course || 'Online MBA Marketing',
      value: action === 'form_submit' ? 10 : 5,
      ...cleanDetails
    });
  }

  // 3. Trigger Google Ads Enhanced Conversions for Leads if action === 'form_submit'
  const userEmail = email || '';
  const userPhone = phone || phone_number || '';
  if (action === 'form_submit' && (userEmail || userPhone)) {
    pushEnhancedLeadConversion(userEmail, userPhone);
  }

  // Fallback console log in development
  if (process.env.NODE_ENV !== 'production') {
    console.log(`[Conversion Tracking] ${eventName}:`, payload);
  }
}

import { getTrackingData } from '../utils/utm';

export interface LeadPayload {
  fullName: string;
  email: string;
  phone: string;
  workExperience?: string;
  specialization?: string;
  courseName?: string;
  courseDegree?: string;
  university?: string;
  universityCode?: string;
  formTrigger?: string;
  pageUrl?: string;
}

export interface LeadSubmissionResponse {
  success: boolean;
  message: string;
  leadId?: string;
}

/**
 * Validates lead inputs before submission
 */
export function validateLeadData(data: { fullName: string; phone: string; email?: string }): { valid: boolean; error?: string } {
  if (!data.fullName || data.fullName.trim().length < 2) {
    return { valid: false, error: "Please enter your full name." };
  }

  const cleanPhone = data.phone.replace(/\D/g, '');
  if (!cleanPhone || cleanPhone.length !== 10) {
    return { valid: false, error: "Please enter a valid 10-digit mobile number." };
  }

  if (data.email !== undefined && data.email !== '') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim())) {
      return { valid: false, error: "Please enter a valid email address." };
    }
  }

  return { valid: true };
}

/**
 * Submits lead data to our secure backend API (/api/leadsquared/capture)
 * which communicates with LeadSquared Lead Capture API server-side.
 */
export async function captureLead(payload: LeadPayload): Promise<LeadSubmissionResponse> {
  const tracking = getTrackingData();

  const formattedTimestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour12: true,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  const requestBody = {
    fullName: payload.fullName.trim(),
    email: (payload.email || "").trim(),
    phone: payload.phone.replace(/\D/g, ''),
    workExperience: payload.workExperience || "",
    specialization: payload.specialization || "General / None",
    courseName: payload.courseName || "General",
    courseDegree: payload.courseDegree || "",
    university: payload.university || "N/A",
    universityCode: payload.universityCode || "N/A",
    formTrigger: payload.formTrigger || "unknown",
    pageUrl: payload.pageUrl || (typeof window !== 'undefined' ? window.location.href : ''),
    timestamp: formattedTimestamp,

    // UTM & Tracking attribution
    utm_source: tracking.utm_source,
    utm_medium: tracking.utm_medium,
    utm_campaign: tracking.utm_campaign,
    utm_term: tracking.utm_term,
    utm_content: tracking.utm_content,
    placement: tracking.placement,
    utm_adgroup: tracking.utm_adgroup,
    matchtype: tracking.matchtype,
    utm_device: tracking.utm_device,
    gclid: tracking.gclid,
    fbclid: tracking.fbclid,
    landingPageUrl: tracking.landing_page_url,
    referrer: tracking.referrer
  };

  try {
    const response = await fetch('/api/leadsquared/capture', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json().catch(() => null);

    if (!response.ok || !data) {
      const errorMessage = data?.message || "Unable to submit your enquiry. Please try again.";
      return {
        success: false,
        message: errorMessage
      };
    }

    return {
      success: Boolean(data.success),
      message: data.message || (data.success ? "Thank you. Your enquiry has been submitted successfully." : "Unable to submit your enquiry."),
      leadId: data.leadId
    };
  } catch (error) {
    console.error("Network or submission error:", error);
    return {
      success: false,
      message: "Network connection error. Please check your internet connection and try again."
    };
  }
}

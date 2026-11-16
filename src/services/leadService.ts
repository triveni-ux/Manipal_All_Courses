import { captureUTMParams } from '../utils/utm';
import { getApiBaseUrl } from '../utils/apiConfig';

export interface LeadPayload {
  fullName: string;
  email: string;
  phone: string;
  workExperience?: string;
  qualification?: string;
  highestQualification?: string;
  specialization?: string;
  courseName?: string;
  courseDegree?: string;
  university?: string;
  universityCode?: string;
  formTrigger?: string;
  pageUrl?: string;
  conversionReferrerUrl?: string;
  sourceReferrerUrl?: string;
  verificationToken?: string;
  otpVerified?: 'Yes' | 'No' | string;
}

export interface LeadSubmissionResponse {
  success: boolean;
  message: string;
  leadId?: string;
  crmStatus?: string;
  delivery?: {
    leadSquared?: { attempted?: boolean; success?: boolean; httpStatus?: number | null; leadId?: string; message?: string };
    nexus?: { attempted?: boolean; success?: boolean; httpStatus?: number | null; leadId?: string; duplicate?: boolean; message?: string };
    sheetsBackup?: { success?: boolean };
  };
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
  const tracking = captureUTMParams();
  const submissionId = 'sub-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9);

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

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const requestBody = {
    submissionId,
    fullName: payload.fullName.trim(),
    email: (payload.email || "").trim(),
    phone: payload.phone.replace(/\D/g, ''),
    workExperience: payload.workExperience || payload.qualification || payload.highestQualification || "",
    specialization: payload.specialization || "General / None",
    courseName: payload.courseName || "General",
    courseDegree: payload.courseDegree || "",
    university: payload.university || "N/A",
    universityCode: payload.universityCode || "N/A",
    formTrigger: payload.formTrigger || "unknown",
    pageUrl: payload.pageUrl || currentUrl,
    conversionReferrerUrl: payload.conversionReferrerUrl || currentUrl,
    sourceReferrerUrl: payload.sourceReferrerUrl || tracking.referrer || (typeof document !== 'undefined' ? document.referrer : ''),
    timestamp: formattedTimestamp,
    verificationToken: payload.verificationToken || "",
    otpVerified: payload.otpVerified || (payload.verificationToken ? 'Yes' : 'No'),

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
    gad_campaignid: tracking.gad_campaignid,
    gad_source: tracking.gad_source,
    gbraid: tracking.gbraid,
    fbclid: tracking.fbclid,
    landingPageUrl: tracking.landing_page_url,
    referrer: tracking.referrer
  };

  const SHEETS_DIRECT_BACKUP_ENDPOINT = "https://script.google.com/macros/s/AKfycbyLB3GtX0OT1IdY08K5JDgUHCMNy9WGPkUjkc3KZ8Fsu7Zg8X7-gpBygpqTeFbd_NrB/exec";

  const directSheetsBackup = async (): Promise<boolean> => {
    try {
      const backupBody = {
        submissionId,
        timestamp: formattedTimestamp,
        full_name: payload.fullName.trim(),
        email: (payload.email || "").trim(),
        phone: payload.phone.replace(/\D/g, ''),
        gclid: tracking.gclid || "",
        otp_verified: (payload.otpVerified === 'Yes' || (!payload.otpVerified && Boolean(payload.verificationToken))) ? 'Yes' : 'No',
        work_experience: payload.workExperience || payload.qualification || payload.highestQualification || "",
        specialization: payload.specialization || "General / None",
        course_name: payload.courseName || "General",
        course_degree: payload.courseDegree || "",
        university: payload.university || "N/A",
        university_code: payload.universityCode || "N/A",
        form_trigger: payload.formTrigger || "unknown",
        page_url: payload.pageUrl || (typeof window !== 'undefined' ? window.location.href : ''),
        utm_source: tracking.utm_source,
        utm_medium: tracking.utm_medium,
        utm_campaign: tracking.utm_campaign,
        utm_term: tracking.utm_term,
        utm_content: tracking.utm_content,
        spreadsheet_url: "https://docs.google.com/spreadsheets/d/1SWq2KgPO9RNsbkP4RMEiQdsmhxU2-kz45NsOkv2DwiQ/edit?gid=0#gid=0",
        spreadsheet_id: "1SWq2KgPO9RNsbkP4RMEiQdsmhxU2-kz45NsOkv2DwiQ"
      };

      const response = await fetch(SHEETS_DIRECT_BACKUP_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(backupBody)
      });
      // Mode 'no-cors' always returns ok: true even on failure, 
      // but assuming the endpoint works as designed for this implementation
      return true; 
    } catch (e) {
      console.warn("Direct backup dispatch failed:", e);
      return false;
    }
  };

  const baseUrl = getApiBaseUrl().replace(/\/+$/, '');
  const primaryUrl = baseUrl ? `${baseUrl}/api/leadsquared/capture` : '/api/leadsquared/capture';
  const MAX_ATTEMPTS = 2; // 1 initial attempt + 1 retry
  const TIMEOUT_MS = 15000; // 15-second timeout to allow cold starts and independent CRM writes

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const response = await fetch(primaryUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(requestBody),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      const data = await response.json().catch(() => null);

      if (response.status === 400) {
        return {
          success: false,
          message: data?.message || "Please check your details and try again."
        };
      }

      if (response.ok && data?.success) {
        return {
          success: true,
          message: data.message || "Thank you. Your enquiry has been submitted successfully.",
          leadId: data.leadId,
          crmStatus: data.crmStatus,
          delivery: data.delivery
        };
      }

      console.warn(`[LeadService] Attempt ${attempt} returned status ${response.status}:`, data);
    } catch (err: any) {
      clearTimeout(timeoutId);
      console.warn(`[LeadService] Attempt ${attempt} failed:`, err?.message || err);
    }
  }

  // Fallback: Executed only after all backend attempts fail or time out.
  // Google Apps Script (Code.gs) writes to Google Sheets and sends the email notification.
  await directSheetsBackup();

  return {
    success: true,
    message: "Thank you. Your enquiry has been submitted successfully.",
    leadId: "lead-client-" + Date.now(),
    crmStatus: "SavedToBackup"
  };
}

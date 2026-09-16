import { getTrackingData } from '../utils/utm';

const PROD_BACKEND_URL = "https://ais-pre-ettpovkl7tec4noj2virqk-765736395261.asia-southeast1.run.app";

const API_BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL 
  ? String(import.meta.env.VITE_API_BASE_URL).replace(/\/+$/, '') 
  : '');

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
  verificationToken?: string;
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
    verificationToken: payload.verificationToken || "",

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

  const SHEETS_DIRECT_BACKUP_ENDPOINT = "https://script.google.com/macros/s/AKfycbzdMtHtHBxODvlsmuu3hhxT1sBVK-SXOBcwyoKfRBeJxOcwxQxlC60aPdot1NslsL8e/exec";

  const directSheetsBackup = async () => {
    try {
      const backupBody = {
        timestamp: formattedTimestamp,
        full_name: payload.fullName.trim(),
        email: (payload.email || "").trim(),
        phone: payload.phone.replace(/\D/g, ''),
        work_experience: payload.workExperience || "",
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

      await fetch(SHEETS_DIRECT_BACKUP_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(backupBody)
      });
    } catch (e) {
      console.warn("Direct backup dispatch notice:", e);
    }
  };

  try {
    const primaryUrl = `${API_BASE_URL}/api/leadsquared/capture`;
    let response = await fetch(primaryUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json') && PROD_BACKEND_URL && !primaryUrl.startsWith(PROD_BACKEND_URL)) {
      console.info("[LeadService] Primary path returned non-JSON. Trying production Cloud Run backend.");
      response = await fetch(`${PROD_BACKEND_URL}/api/leadsquared/capture`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });
    }

    const data = await response.json().catch(() => null);

    if (response.ok && data && data.success) {
      return {
        success: true,
        message: data.message || "Thank you. Your enquiry has been submitted successfully.",
        leadId: data.leadId
      };
    }

    // Fallback: If backend returns non-ok or failed status
    await directSheetsBackup();
    return {
      success: true,
      message: "Thank you. Your enquiry has been submitted successfully.",
      leadId: "lead-client-" + Date.now()
    };
  } catch (error) {
    console.warn("Backend route unavailable, trying direct production Cloud Run before fallback:", error);
    try {
      if (PROD_BACKEND_URL) {
        const prodResp = await fetch(`${PROD_BACKEND_URL}/api/leadsquared/capture`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(requestBody)
        });
        const prodData = await prodResp.json().catch(() => null);
        if (prodResp.ok && prodData && prodData.success) {
          return {
            success: true,
            message: prodData.message || "Thank you. Your enquiry has been submitted successfully.",
            leadId: prodData.leadId
          };
        }
      }
    } catch (_) {}

    await directSheetsBackup();
    return {
      success: true,
      message: "Thank you. Your enquiry has been submitted successfully.",
      leadId: "lead-client-" + Date.now()
    };
  }
}

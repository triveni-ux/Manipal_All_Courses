import { getUTMParams } from './utm';

// TODO: Replace with your deployed Apps Script Web App URL
export const SHEETS_ENDPOINT = "https://script.google.com/macros/s/AKfycbzdMtHtHBxODvlsmuu3hhxT1sBVK-SXOBcwyoKfRBeJxOcwxQxlC60aPdot1NslsL8e/exec";

export interface LeadFormData {
  fullName: string;
  email: string;
  phone: string;
  workExperience: string;
  specialization: string;
}

export interface FormContext {
  course_name?: string;
  course_degree?: string;
  university?: string;
  university_code?: string;
  form_trigger: string;
  page_url: string;
}

export async function submitLeadForm(formData: LeadFormData, context: FormContext) {
  const utmData = getUTMParams();
  
  // Format Indian standard timestamp (IST)
  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour12: true,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  const payload = {
    // Exact keys requested by user
    timestamp: timestamp,
    full_name: formData.fullName,
    email: formData.email,
    phone: formData.phone,
    work_experience: formData.workExperience,
    specialization: formData.specialization || "General / None",
    course_name: context.course_name || "General",
    course_degree: context.course_degree || "",
    university: context.university || "N/A",
    university_code: context.university_code || "N/A",
    form_trigger: context.form_trigger || "unknown",
    page_url: context.page_url || (typeof window !== 'undefined' ? window.location.href : ''),
    utm_source: utmData.utm_source || "",
    utm_medium: utmData.utm_medium || "",
    utm_campaign: utmData.utm_campaign || "",
    utm_term: utmData.utm_term || "",
    utm_content: utmData.utm_content || "",

    // Target Spreadsheet details
    spreadsheet_url: "https://docs.google.com/spreadsheets/d/1SWq2KgPO9RNsbkP4RMEiQdsmhxU2-kz45NsOkv2DwiQ/edit?gid=0#gid=0",
    spreadsheet_id: "1SWq2KgPO9RNsbkP4RMEiQdsmhxU2-kz45NsOkv2DwiQ"
  };

  try {
    await fetch(SHEETS_ENDPOINT, {
      method: "POST",
      mode: "no-cors", 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return true;
  } catch (err) {
    console.error("Submission error:", err);
    return false;
  }
}

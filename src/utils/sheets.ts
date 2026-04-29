import { getUTMParams } from './utm';

// TODO: Replace with your deployed Apps Script Web App URL
export const SHEETS_ENDPOINT = "https://script.google.com/macros/s/AKfycbMJuYMiFmkFfwz-A2YRFvoFB6hB1cnopNHwvvmWlrEcYdKo7bKdsa_kFvR4m1LWrKH8w/exec";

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
  
  const payload = {
    full_name: formData.fullName,
    email: formData.email,
    phone: formData.phone,
    work_experience: formData.workExperience,
    specialization: formData.specialization || "",
    ...context,
    timestamp: new Date().toISOString(),
    ...utmData
  };

  try {
    const response = await fetch(SHEETS_ENDPOINT, {
      method: "POST",
      mode: "no-cors", // Required for Apps Script CORS
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return true;
  } catch (err) {
    console.error("Submission error:", err);
    return false;
  }
}

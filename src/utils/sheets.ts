import { getUTMParams } from './utm';

// TODO: Replace with your deployed Apps Script Web App URL
export const SHEETS_ENDPOINT = "https://script.google.com/macros/s/AKfycbwE5bv2Ed4sQi5Yr-zG7koEGjRO0QEXRRFwuVwCerWovo8E3Kfd8tmkBsQYxg2w6YXrMg/exec";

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
    // Identity
    fullName: formData.fullName,
    name: formData.fullName,
    "Full Name": formData.fullName,

    // Contact
    email: formData.email,
    phone: formData.phone,
    "Email Address": formData.email,
    "Phone Number": formData.phone,

    // Qualification
    workExperience: formData.workExperience,
    work_experience: formData.workExperience,
    "Work Experience": formData.workExperience,
    experience: formData.workExperience,
    
    specialization: formData.specialization || "",
    "Specialization": formData.specialization || "",

    // Context
    course: context.course_name || "General",
    course_name: context.course_name || "General",
    "Course Name": context.course_name || "General",
    degree: context.course_degree || "",
    "Degree": context.course_degree || "",
    
    university: context.university || context.university_code || "N/A",
    university_code: context.university_code || "N/A",
    "University": context.university || context.university_code || "N/A",

    // Tracking
    page_url: context.page_url || (typeof window !== 'undefined' ? window.location.href : ''),
    pageUrl: context.page_url || (typeof window !== 'undefined' ? window.location.href : ''),
    "Page URL": context.page_url || (typeof window !== 'undefined' ? window.location.href : ''),
    url: context.page_url || (typeof window !== 'undefined' ? window.location.href : ''),
    
    form_trigger: context.form_trigger || "unknown",
    timestamp: new Date().toISOString(),

    // UTMs
    ...utmData,
    utmSource: utmData.utm_source,
    utmMedium: utmData.utm_medium,
    utmCampaign: utmData.utm_campaign,
    // Add additional UTM fallbacks if needed
    source: utmData.utm_source,
    medium: utmData.utm_medium,
    campaign: utmData.utm_campaign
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

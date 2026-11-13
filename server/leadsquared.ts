import dotenv from 'dotenv';
import { verifyVerificationToken } from './twilio';

dotenv.config();

export interface ServerLeadPayload {
  submissionId?: string;
  fullName: string;
  email?: string;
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
  timestamp?: string;
  otpVerified?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  placement?: string;
  utm_adgroup?: string;
  matchtype?: string;
  utm_device?: string;
  gclid?: string;
  gad_campaignid?: string;
  gad_source?: string;
  gbraid?: string;
  fbclid?: string;
  landingPageUrl?: string;
  referrer?: string;
  verificationToken?: string;
}

export interface LeadSquaredAttribute {
  Attribute: string;
  Value: string;
}

export interface LeadSquaredResult {
  success: boolean;
  message: string;
  leadId?: string;
  status?: string;
  httpStatus?: number;
  crmStatus?: 'CapturedInCRM' | 'Failed' | 'Skipped';
  rawResponse?: any;
}

// LeadSquared Field Schema Mapping verified from LeadsMetaData.Get
export const LEADSQUARED_FIELD_MAPPING = {
  searchBy: "SearchBy",
  fullName: "FullName",
  firstName: "FirstName",
  lastName: "LastName",
  email: "EmailAddress",
  phone: "Phone",
  mobile: "Mobile",
  notes: "Notes",
  leadSource: "Source",
  utm_medium: "SourceMedium",
  utm_campaign: "SourceCampaign",
  utm_content: "SourceContent",
  sourceReferrer: "SourceReferrer",
  course: "mx_Course",
  courseApplyingFor: "mx_course_applying_for",
  university: "mx_University",
  enquiredUniversity: "mx_Enquired_University",
  otpVerified: "mx_OTP_Verified",
  specialization: "mx_Preferred_Specialization",
  workExperience: "mx_Work_Experience",
  qualification: "mx_Qualification",
  gclid: "mx_gclid",
  pageUrl: "mx_Page_URL"
};

// Verified exact dropdown options from Marvell LeadSquared Schema (LeadsMetaData.Get)
const ALLOWED_WORK_EXPERIENCE = new Set<string>([
  "10+ years",
  "1-3 Years",
  "Less than 1 year",
  "Fresher (0 years)",
  "1–2 years",
  "5–10 years",
  "2–5 years",
  "5+ Years",
  "3-5 Years",
  "Student (Postgraduate)",
  "Student (Undergraduate)",
  "Student (Final Yr UG)"
]);

// Known qualification values sent by non-MBA / comparison forms (sometimes passed via workExperience)
const QUALIFICATION_VALUES = new Set<string>([
  "12th / Higher Secondary",
  "10+2 / Intermediate",
  "Diploma Holder",
  "Graduation / Bachelor's Degree",
  "Bachelor's Degree",
  "BCA / B.Sc (IT/CS)",
  "Post Graduation / Master's Degree",
  "Master's Degree",
  "Final Year Student",
  "Other / Professional",
  "Other"
]);

const WORK_EXPERIENCE_PICKLIST_MAP: Record<string, string> = {
  "working professional (0-2 yrs)": "1–2 years",
  "working professional (2-5 yrs)": "2–5 years",
  "working professional (5+ yrs)": "5+ Years",
  "0-2 yrs": "1–2 years",
  "2-5 yrs": "2–5 years",
  "5+ yrs": "5+ Years",
  "1-2 years": "1–2 years",
  "2-5 years": "2–5 years",
  "5-10 years": "5–10 years"
};

function resolveQualificationAndWorkExperience(lead: ServerLeadPayload): {
  qualification?: string;
  workExperiencePicklist?: string;
  rawWorkExperience?: string;
} {
  const explicitQualification = String(lead.highestQualification || lead.qualification || '').trim();
  const rawWorkExp = String(lead.workExperience || '').trim();

  let resolvedQualification = explicitQualification || undefined;
  let resolvedWorkExp: string | undefined;

  if (rawWorkExp) {
    // 1. Check if rawWorkExp is actually an educational qualification option from non-MBA forms
    if (QUALIFICATION_VALUES.has(rawWorkExp)) {
      if (!resolvedQualification) {
        resolvedQualification = rawWorkExp;
      }
      return {
        qualification: resolvedQualification,
        workExperiencePicklist: undefined,
        rawWorkExperience: undefined
      };
    }

    // 2. Check if rawWorkExp matches an exact LeadSquared picklist option
    if (ALLOWED_WORK_EXPERIENCE.has(rawWorkExp)) {
      resolvedWorkExp = rawWorkExp;
      // Extract academic status if Student (...) was selected and no explicit qualification exists
      if (!resolvedQualification && rawWorkExp.startsWith('Student (')) {
        resolvedQualification = rawWorkExp;
      }
    } else {
      // 3. Normalize MBA form strings (e.g., "Working Professional (2-5 Yrs)") to LSQ picklist
      const normalizedKey = rawWorkExp.toLowerCase();
      const mapped = WORK_EXPERIENCE_PICKLIST_MAP[normalizedKey];
      if (mapped && ALLOWED_WORK_EXPERIENCE.has(mapped)) {
        resolvedWorkExp = mapped;
      }
    }
  }

  return {
    qualification: resolvedQualification,
    workExperiencePicklist: resolvedWorkExp,
    rawWorkExperience: rawWorkExp || undefined
  };
}

const ALLOWED_PREFERRED_SPECIALIZATIONS = new Set<string>([
  "Marketing",
  "General / None",
  "Finance",
  "Healthcare Management",
  "English + Political Science + Sociology",
  "Retail Management",
  "Logistics & Supply Chain",
  "Operations Management",
  "Project Management",
  "Marketing Management",
  "Human Resources",
  "MBA in Marketing Management",
  "Software Engineering",
  "IT Management",
  "Human Resource Management"
]);

const LSQ_TIMEOUT_MS = 8000;

function maskEmail(email?: string): string {
  if (!email) return "N/A";
  const parts = email.split("@");
  if (parts.length !== 2) return "***";
  const name = parts[0];
  const maskedName = name.length > 2 ? `${name[0]}***${name[name.length - 1]}` : "***";
  return `${maskedName}@${parts[1]}`;
}

function maskPhone(phone?: string): string {
  if (!phone) return "N/A";
  const clean = phone.replace(/\D/g, '');
  if (clean.length >= 6) {
    return `${clean.slice(0, 2)}******${clean.slice(-2)}`;
  }
  return "******";
}

function formatPhoneWithCountryCode(phone: string): string {
  const cleaned = (phone || "").replace(/\D/g, "");
  const last10 = cleaned.slice(-10);
  return `+91-${last10}`;
}

function getNormalizedUniversity(uni: string, uniCode: string): 'MUJ' | 'SMU' {
  const str = (uniCode || uni || "").toUpperCase();
  if (str.includes("SMU") || str.includes("SIKKIM")) return "SMU";
  return "MUJ";
}

function getAllowedCourse(university: 'MUJ' | 'SMU', inputCourse: string): string {
  const normalized = (inputCourse || "").trim().toLowerCase();

  if (university === 'MUJ') {
    if (normalized.includes('mba')) return 'MBA';
    if (normalized.includes('bba')) return 'BBA';
    if (normalized.includes('b.com') || normalized.includes('bcom')) return 'B.Com';
    if (normalized.includes('m.com') || normalized.includes('mcom')) return 'M.Com';
    if (normalized.includes('bca')) return 'BCA';
    if (normalized.includes('mca')) return 'MCA';
    if (normalized.includes('jmc') || normalized.includes('journalism')) return 'MA.JMC';
    if (normalized.includes('economics')) return 'MA in Economics';
    if (normalized.includes('math') || normalized.includes('mathematics')) return 'MSc in Mathematics';
    return 'MBA';
  } else {
    if (normalized.includes('mba')) return 'MBA';
    if (normalized.includes('bba')) return 'BBA';
    if (normalized.includes('b.com') || normalized.includes('bcom')) return 'B.Com';
    if (normalized.includes('m.com') || normalized.includes('mcom')) return 'M.Com';
    if (normalized.includes('mca')) return 'MCA';
    if (normalized.includes('political')) return 'MA in Political Science';
    if (normalized.includes('sociology')) return 'MA in Sociology';
    if (normalized.includes('english')) return 'MA in English';
    if (normalized.includes('ba')) return 'BA';
    return 'MBA';
  }
}

/**
 * Validates lead inputs on the server
 */
export function validateServerLead(data: ServerLeadPayload): { valid: boolean; error?: string } {
  if (!data.fullName || typeof data.fullName !== 'string' || data.fullName.trim().length < 2) {
    return { valid: false, error: "Valid full name is required (minimum 2 characters)." };
  }
  if (data.fullName.length > 100) {
    return { valid: false, error: "Full name is too long (maximum 100 characters)." };
  }

  const cleanPhone = (data.phone || '').replace(/\D/g, '').slice(-10);
  if (!cleanPhone || cleanPhone.length !== 10) {
    return { valid: false, error: "Valid 10-digit mobile number is required." };
  }

  if (data.email && data.email.trim().length > 0) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim()) || data.email.length > 120) {
      return { valid: false, error: "Valid email address is required." };
    }
  }

  return { valid: true };
}

/**
 * Builds the attribute payload for LeadSquared Lead.CreateOrUpdate REST API.
 * Uses 'SearchBy: Phone' to update existing leads by mobile number and prevent duplicates.
 */
export function buildLeadSquaredPayload(lead: ServerLeadPayload): LeadSquaredAttribute[] {
  const cleanFullName = String(lead.fullName || '').trim();
  const formattedPhone = formatPhoneWithCountryCode(lead.phone);
  const university = getNormalizedUniversity(lead.university || '', lead.universityCode || '');
  const courseApplyingFor = getAllowedCourse(university, lead.courseName || lead.specialization || '');
  const otpVerifiedStatus: 'Yes' | 'No' = lead.otpVerified === 'Yes' ? 'Yes' : 'No';

  const hasUtmSource = !!(lead.utm_source && String(lead.utm_source).trim());
  const hasUtmMedium = !!(lead.utm_medium && String(lead.utm_medium).trim());
  const sourceValue = hasUtmSource ? String(lead.utm_source).trim() : "Agents";
  const sourceMediumValue = hasUtmMedium ? String(lead.utm_medium).trim() : "MANU";

  const trackingAttributes: LeadSquaredAttribute[] = [];

  if (lead.utm_campaign && String(lead.utm_campaign).trim()) {
    trackingAttributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.utm_campaign, Value: String(lead.utm_campaign).trim() });
    trackingAttributes.push({ Attribute: "mx_utm_campaign", Value: String(lead.utm_campaign).trim() });
  }
  if (lead.utm_content && String(lead.utm_content).trim()) {
    trackingAttributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.utm_content, Value: String(lead.utm_content).trim() });
    trackingAttributes.push({ Attribute: "mx_utm_content", Value: String(lead.utm_content).trim() });
  }
  const referrerVal = lead.referrer || lead.sourceReferrerUrl;
  if (referrerVal && String(referrerVal).trim()) {
    trackingAttributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.sourceReferrer, Value: String(referrerVal).trim() });
  }

  if (lead.utm_source && String(lead.utm_source).trim()) {
    trackingAttributes.push({ Attribute: "mx_utm_source", Value: String(lead.utm_source).trim() });
  }
  if (lead.utm_medium && String(lead.utm_medium).trim()) {
    trackingAttributes.push({ Attribute: "mx_utm_medium", Value: String(lead.utm_medium).trim() });
  }
  if (lead.utm_adgroup && String(lead.utm_adgroup).trim()) {
    trackingAttributes.push({ Attribute: "mx_utm_ad_group", Value: String(lead.utm_adgroup).trim() });
  }
  if (lead.utm_term && String(lead.utm_term).trim()) {
    trackingAttributes.push({ Attribute: "mx_utm_term", Value: String(lead.utm_term).trim() });
  }
  const pageUrlVal = lead.pageUrl || lead.landingPageUrl;
  if (pageUrlVal && String(pageUrlVal).trim()) {
    trackingAttributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.pageUrl, Value: String(pageUrlVal).trim() });
  }
  if (lead.gclid && String(lead.gclid).trim()) {
    trackingAttributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.gclid, Value: String(lead.gclid).trim() });
  }

  const attributes: LeadSquaredAttribute[] = [
    { Attribute: LEADSQUARED_FIELD_MAPPING.searchBy, Value: "Phone" },
    { Attribute: LEADSQUARED_FIELD_MAPPING.firstName, Value: cleanFullName },
    { Attribute: LEADSQUARED_FIELD_MAPPING.phone, Value: formattedPhone },
    { Attribute: LEADSQUARED_FIELD_MAPPING.mobile, Value: formattedPhone },
    { Attribute: LEADSQUARED_FIELD_MAPPING.leadSource, Value: sourceValue },
    { Attribute: LEADSQUARED_FIELD_MAPPING.utm_medium, Value: sourceMediumValue },
    { Attribute: LEADSQUARED_FIELD_MAPPING.course, Value: courseApplyingFor },
    { Attribute: LEADSQUARED_FIELD_MAPPING.courseApplyingFor, Value: courseApplyingFor },
    { Attribute: LEADSQUARED_FIELD_MAPPING.university, Value: university },
    { Attribute: LEADSQUARED_FIELD_MAPPING.enquiredUniversity, Value: university },
    { Attribute: LEADSQUARED_FIELD_MAPPING.otpVerified, Value: otpVerifiedStatus },
    ...trackingAttributes
  ];

  if (lead.email && typeof lead.email === 'string' && lead.email.trim()) {
    attributes.push({
      Attribute: LEADSQUARED_FIELD_MAPPING.email,
      Value: lead.email.trim()
    });
  }

  const notesParts: string[] = [];
  if (lead.submissionId && String(lead.submissionId).trim()) {
    notesParts.push(`Submission ID: ${String(lead.submissionId).trim()}`);
  }
  if (lead.courseName && String(lead.courseName).trim()) {
    notesParts.push(`Course: ${String(lead.courseName).trim()}`);
  }
  if (lead.university && String(lead.university).trim()) {
    notesParts.push(`University: ${String(lead.university).trim()}`);
  }

  const { qualification, workExperiencePicklist, rawWorkExperience } = resolveQualificationAndWorkExperience(lead);

  if (qualification) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.qualification, Value: qualification });
    notesParts.push(`Qualification: ${qualification}`);
  }

  if (workExperiencePicklist) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.workExperience, Value: workExperiencePicklist });
    notesParts.push(`Work Experience: ${rawWorkExperience || workExperiencePicklist}`);
  } else if (rawWorkExperience) {
    notesParts.push(`Work Experience: ${rawWorkExperience}`);
    console.info(`[LeadSquared REST] Omitted optional mx_Work_Experience dropdown (unmatched value: "${rawWorkExperience}"). Preserved in Notes.`);
  }

  if (lead.specialization && String(lead.specialization).trim()) {
    const rawSpec = String(lead.specialization).trim();
    if (ALLOWED_PREFERRED_SPECIALIZATIONS.has(rawSpec)) {
      attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.specialization, Value: rawSpec });
    } else {
      attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.specialization, Value: "General / None" });
      notesParts.push(`Specialization: ${rawSpec}`);
      console.info(`[LeadSquared REST] Mapped unsupported specialization "${rawSpec}" to "General / None". Preserved original in Notes.`);
    }
  }

  if (lead.formTrigger && String(lead.formTrigger).trim()) {
    notesParts.push(`Trigger: ${String(lead.formTrigger).trim()}`);
  }

  if (notesParts.length > 0) {
    attributes.push({
      Attribute: LEADSQUARED_FIELD_MAPPING.notes,
      Value: notesParts.join(" | ")
    });
  }

  return attributes;
}

/**
 * Sends an OTP-verified lead to LeadSquared CRM via Lead.CreateOrUpdate REST API.
 * Uses phone-based UPSERT (SearchBy: "Phone") and never hardcodes credentials.
 */
export async function sendLeadToLeadSquared(lead: ServerLeadPayload): Promise<LeadSquaredResult> {
  const timestamp = new Date().toISOString();
  const maskedEmail = maskEmail(lead.email);
  const maskedPhone = maskPhone(lead.phone);
  const cleanPhone = String(lead.phone || '').replace(/\D/g, '').slice(-10);

  // Preserve true OTP verification status (never falsely mark unverified leads as 'Yes')
  const tokenValidation = cleanPhone ? verifyVerificationToken(cleanPhone, lead.verificationToken) : { valid: false };
  const otpVerifiedStatus: 'Yes' | 'No' = (tokenValidation.valid || lead.otpVerified === 'Yes') ? 'Yes' : 'No';

  const validation = validateServerLead(lead);
  if (!validation.valid) {
    console.warn(`[${timestamp}] [LeadSquared REST] Validation failed for Phone: ${maskedPhone}: ${validation.error}`);
    return {
      success: false,
      crmStatus: "Failed",
      status: "ValidationError",
      message: validation.error || "Invalid lead payload."
    };
  }

  const accessKey = process.env.LEADSQUARED_ACCESS_KEY?.trim();
  const secretKey = process.env.LEADSQUARED_SECRET_KEY?.trim();

  if (!accessKey || !secretKey) {
    const missingVars: string[] = [];
    if (!accessKey) missingVars.push('LEADSQUARED_ACCESS_KEY');
    if (!secretKey) missingVars.push('LEADSQUARED_SECRET_KEY');

    console.warn(`[${timestamp}] [LeadSquared REST] Missing required environment variable(s): ${missingVars.join(', ')}. LeadSquared sync skipped.`);
    return {
      success: false,
      crmStatus: "Skipped",
      status: "MissingCredentials",
      message: `Missing LeadSquared credentials: ${missingVars.join(', ')}`
    };
  }

  const rawHost = process.env.LEADSQUARED_HOST?.trim() || "api-in21.leadsquared.com";
  const host = rawHost.replace(/^https?:\/\//, '').replace(/\/+$/, '');
  const apiUrl = `https://${host}/v2/LeadManagement.svc/Lead.CreateOrUpdate?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}`;

  const payload = buildLeadSquaredPayload({
    ...lead,
    otpVerified: otpVerifiedStatus
  });

  console.info(`[${timestamp}] [LeadSquared REST] Submitting Lead.CreateOrUpdate (Host: ${host}, Phone: ${maskedPhone}, Email: ${maskedEmail}, OTP Verified: ${otpVerifiedStatus}, Attributes: ${payload.length})`);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), LSQ_TIMEOUT_MS);

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    const responseText = await response.text();
    let responseData: any = null;
    try {
      responseData = JSON.parse(responseText);
    } catch {
      responseData = { raw: responseText };
    }

    console.info(`[${timestamp}] [LeadSquared REST] HTTP Status: ${response.status}`);
    console.info(`[${timestamp}] [LeadSquared REST] Response Body: ${responseText}`);

    const extractedLeadId = responseData?.Message?.Id || responseData?.Message?.RelatedId || responseData?.Id || responseData?.leadId;
    const hasValidLeadId = typeof extractedLeadId === 'string' && extractedLeadId.trim().length > 0;

    if (response.ok && responseData?.Status === "Success" && hasValidLeadId) {
      const leadId = extractedLeadId.trim();
      console.info(`[${timestamp}] [LeadSquared REST] Lead captured/updated successfully. Lead ID: ${leadId}`);
      return {
        success: true,
        message: "Lead captured/updated in LeadSquared CRM.",
        leadId,
        status: responseData.Status,
        httpStatus: response.status,
        crmStatus: "CapturedInCRM",
        rawResponse: responseData
      };
    }

    const errorMessage =
      responseData?.ExceptionMessage ||
      (typeof responseData?.Message === 'string' ? responseData.Message : undefined) ||
      `Lead.CreateOrUpdate failed with HTTP ${response.status}`;

    console.warn(`[${timestamp}] [LeadSquared REST Error] Status=${response.status}, Message=${errorMessage}`);
    return {
      success: false,
      message: errorMessage,
      status: responseData?.Status || "Error",
      httpStatus: response.status,
      crmStatus: "Failed",
      rawResponse: responseData
    };
  } catch (err: any) {
    const isAbort = err?.name === 'AbortError';
    const errorMessage = isAbort
      ? `LeadSquared API request timed out after ${LSQ_TIMEOUT_MS}ms`
      : (err?.message || "LeadSquared API request failed");

    console.error(`[${timestamp}] [LeadSquared REST ${isAbort ? 'Timeout' : 'Exception'}]:`, errorMessage);
    return {
      success: false,
      message: errorMessage,
      status: isAbort ? "Timeout" : "Exception",
      crmStatus: "Failed"
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

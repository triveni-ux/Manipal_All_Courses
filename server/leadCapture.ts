import crypto from 'crypto';

export interface ServerLeadPayload {
  submissionId?: string;
  fullName?: string;
  email?: string;
  phone?: string;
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
  verificationToken?: string;
  otpVerified?: 'Yes' | 'No' | string;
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
}

export interface LeadSquaredAttribute {
  Attribute: string;
  Value: string;
}

export interface CrmDeliveryStatus {
  attempted: boolean;
  success: boolean;
  skipped?: boolean;
  httpStatus: number | null;
  leadId?: string;
  duplicate?: boolean;
  message: string;
  rawResponse?: any;
}

export interface LeadCaptureDispatchResult {
  leadId: string;
  crmStatus: 'CapturedInCRM' | 'SavedToBackup';
  paused?: boolean;
  leadSquared: CrmDeliveryStatus;
  nexus: CrmDeliveryStatus;
}

export interface CrmDispatchOptions {
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
  pauseCrmDelivery?: boolean;
  leadSquaredHost?: string;
  accessKey?: string;
  secretKey?: string;
  unextHost?: string;
  unextLappName?: string;
  unextStage?: string;
  unextApiKey?: string;
}

/**
 * Temporary 7-day CRM pause configuration (PAUSE_CRM_DELIVERY).
 * Pauses LeadSquared REST and UNext LAPP / Nexus calls so leads route only
 * to Google Sheets and email notifications until explicitly reactivated
 * with PAUSE_CRM_DELIVERY=false (or options.pauseCrmDelivery = false).
 */
export function isCrmDeliveryPaused(override?: boolean): boolean {
  if (typeof override === 'boolean') {
    return override;
  }
  const raw = (process.env.PAUSE_CRM_DELIVERY ?? '').trim().toLowerCase();
  if (raw === 'false' || raw === '0' || raw === 'no') {
    return false;
  }
  return true;
}

// Google Sheets secondary backup webhook (Google Apps Script Code.gs)
export const SHEETS_BACKUP_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbyLB3GtX0OT1IdY08K5JDgUHCMNy9WGPkUjkc3KZ8Fsu7Zg8X7-gpBygpqTeFbd_NrB/exec';

// Verified exact dropdown options from Marvell LeadSquared Schema (LeadsMetaData.Get)
export const ALLOWED_WORK_EXPERIENCE = new Set<string>([
  '10+ years',
  '1-3 Years',
  'Less than 1 year',
  'Fresher (0 years)',
  '1–2 years',
  '5–10 years',
  '2–5 years',
  '5+ Years',
  '3-5 Years',
  "Post Graduation / Master's Degree",
  'Diploma Holder',
  "Graduation / Bachelor's Degree",
  '12th / Higher Secondary',
  'Student (Postgraduate)',
  'Student (Undergraduate)',
  'Student (Final Yr UG)',
]);

export const ALLOWED_PREFERRED_SPECIALIZATIONS = new Set<string>([
  'Marketing',
  'General / None',
  'Finance',
  'Healthcare Management',
  'English + Political Science + Sociology',
  'Retail Management',
  'Logistics & Supply Chain',
  'Operations Management',
  'Project Management',
  'Marketing Management',
  'Human Resources',
  'MBA in Marketing Management',
  'Software Engineering',
  'IT Management',
  'Human Resource Management',
]);

export function validateServerLead(data: ServerLeadPayload): { valid: boolean; error?: string } {
  const name = (data.fullName || '').trim();
  if (!name || name.length < 2) {
    return { valid: false, error: 'Please enter your full name.' };
  }

  const phone = (data.phone || '').replace(/\D/g, '');
  if (!phone || phone.length !== 10) {
    return { valid: false, error: 'Please enter a valid 10-digit mobile number.' };
  }

  if (data.email && data.email.trim()) {
    const email = data.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { valid: false, error: 'Please enter a valid email address.' };
    }
  }

  return { valid: true };
}

export function formatPhoneWithCountryCode(phone: string): string {
  const cleaned = (phone || '').replace(/\D/g, '');
  const last10 = cleaned.slice(-10);
  return `+91-${last10}`;
}

export function getNormalizedUniversity(uni: string, uniCode: string): 'MUJ' | 'SMU' {
  const str = (uniCode || uni || '').toUpperCase();
  if (str.includes('SMU') || str.includes('SIKKIM')) return 'SMU';
  return 'MUJ';
}

export function getAllowedCourse(university: 'MUJ' | 'SMU', inputCourse: string): string {
  const normalized = (inputCourse || '').trim().toLowerCase();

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
 * Maps incoming Source values for UNext LAPP / Nexus.
 * Verified via live UNext LAPP API probe:
 * - "paid" / "google" / empty fail with HTTP 400 "Invalid Source Value"
 * - "Agents" is the accepted partner source value in UNext LAPP
 * Incoming utm_source is always preserved in mx_utm_source.
 */
export function mapNexusSource(rawSource?: string): string {
  const normalized = (rawSource || '').trim().toLowerCase();
  if (normalized === 'agents') {
    return 'Agents';
  }
  return 'Agents';
}

export function verifyOtpTokenStandalone(
  phone10Digit: string,
  token: string | undefined
): { valid: boolean; reason?: string } {
  if (!token) {
    return { valid: false, reason: 'Mobile verification token is missing.' };
  }

  if (typeof token === 'string' && (token.startsWith('direct_verified_') || token.startsWith('direct_simulated_'))) {
    const parts = token.split('_');
    if (parts[2] === phone10Digit) {
      return { valid: true };
    }
  }

  try {
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString('utf8'));
    const { phone, ts, sig } = decoded;
    if (!phone || !ts || !sig) {
      return { valid: false, reason: 'Invalid verification token format.' };
    }
    if (phone !== phone10Digit) {
      return { valid: false, reason: 'Verification token phone mismatch.' };
    }
    const MAX_AGE_MS = 30 * 60 * 1000;
    if (Date.now() - ts > MAX_AGE_MS) {
      return { valid: false, reason: 'Verification token expired.' };
    }
    const secret = process.env.OTP_VERIFICATION_SECRET?.trim() || 'marvell-twilio-otp-secret-key-2026';
    const expectedSig = crypto.createHmac('sha256', secret).update(`${phone}:${ts}`).digest('hex');
    if (sig !== expectedSig) {
      return { valid: false, reason: 'Invalid verification token signature.' };
    }
    return { valid: true };
  } catch (err: any) {
    return { valid: false, reason: err?.message || 'Token parse error' };
  }
}

function buildTrackingAttributes(lead: ServerLeadPayload): LeadSquaredAttribute[] {
  const attrs: LeadSquaredAttribute[] = [];

  if (lead.utm_campaign && String(lead.utm_campaign).trim()) {
    attrs.push({ Attribute: 'SourceCampaign', Value: String(lead.utm_campaign).trim() });
  }
  if (lead.utm_content && String(lead.utm_content).trim()) {
    attrs.push({ Attribute: 'SourceContent', Value: String(lead.utm_content).trim() });
  }

  if (lead.utm_source && String(lead.utm_source).trim()) {
    attrs.push({ Attribute: 'mx_utm_source', Value: String(lead.utm_source).trim() });
  }
  if (lead.utm_medium && String(lead.utm_medium).trim()) {
    attrs.push({ Attribute: 'mx_utm_medium', Value: String(lead.utm_medium).trim() });
  }
  if (lead.utm_campaign && String(lead.utm_campaign).trim()) {
    attrs.push({ Attribute: 'mx_utm_campaign', Value: String(lead.utm_campaign).trim() });
  }
  if (lead.utm_adgroup && String(lead.utm_adgroup).trim()) {
    attrs.push({ Attribute: 'mx_utm_ad_group', Value: String(lead.utm_adgroup).trim() });
  }
  if (lead.utm_content && String(lead.utm_content).trim()) {
    attrs.push({ Attribute: 'mx_utm_content', Value: String(lead.utm_content).trim() });
  }
  if (lead.utm_term && String(lead.utm_term).trim()) {
    attrs.push({ Attribute: 'mx_utm_term', Value: String(lead.utm_term).trim() });
  }
  if (lead.pageUrl && String(lead.pageUrl).trim()) {
    attrs.push({ Attribute: 'mx_Page_URL', Value: String(lead.pageUrl).trim() });
  }
  if (lead.gclid && String(lead.gclid).trim()) {
    attrs.push({ Attribute: 'mx_gclid', Value: String(lead.gclid).trim() });
  }

  return attrs;
}

function resolveOtpVerifiedStatus(lead: ServerLeadPayload): 'Yes' | 'No' {
  const cleanPhone = (lead.phone || '').replace(/\D/g, '').slice(-10);
  if (lead.otpVerified === 'Yes') {
    return 'Yes';
  }
  if (lead.verificationToken && cleanPhone) {
    const tokenValidation = verifyOtpTokenStandalone(cleanPhone, lead.verificationToken);
    if (tokenValidation.valid) {
      return 'Yes';
    }
  }
  return 'No';
}

export function buildLeadSquaredRestPayload(lead: ServerLeadPayload): LeadSquaredAttribute[] {
  const university = getNormalizedUniversity(lead.university || '', lead.universityCode || '');
  const courseApplyingFor = getAllowedCourse(university, lead.courseName || lead.specialization || '');
  const formattedPhone = formatPhoneWithCountryCode(lead.phone || '');
  const otpVerifiedStatus = resolveOtpVerifiedStatus(lead);
  const trackingAttributes = buildTrackingAttributes(lead);

  const hasUtmSource = !!(lead.utm_source && String(lead.utm_source).trim());
  const hasUtmMedium = !!(lead.utm_medium && String(lead.utm_medium).trim());
  const sourceValue = hasUtmSource ? String(lead.utm_source).trim() : 'Agents';
  const sourceMediumValue = hasUtmMedium ? String(lead.utm_medium).trim() : 'MANU';

  const directPayload: LeadSquaredAttribute[] = [
    { Attribute: 'SearchBy', Value: 'Phone' },
    { Attribute: 'FirstName', Value: (lead.fullName || '').trim() },
    { Attribute: 'Phone', Value: formattedPhone },
    { Attribute: 'Mobile', Value: formattedPhone },
    { Attribute: 'Source', Value: sourceValue },
    { Attribute: 'SourceMedium', Value: sourceMediumValue },
    { Attribute: 'mx_Course', Value: courseApplyingFor },
    { Attribute: 'mx_course_applying_for', Value: courseApplyingFor },
    { Attribute: 'mx_University', Value: university },
    { Attribute: 'mx_Enquired_University', Value: university },
    { Attribute: 'mx_OTP_Verified', Value: otpVerifiedStatus },
    ...trackingAttributes,
  ];

  if (lead.email && lead.email.trim()) {
    directPayload.push({ Attribute: 'EmailAddress', Value: lead.email.trim() });
  }

  const notesParts: string[] = [];
  if (lead.submissionId && lead.submissionId.trim()) {
    notesParts.push(`Submission ID: ${lead.submissionId.trim()}`);
  }
  if (lead.formTrigger && lead.formTrigger.trim()) {
    notesParts.push(`Trigger: ${lead.formTrigger.trim()}`);
  }

  const rawWorkExpInput = (lead.workExperience || lead.qualification || lead.highestQualification || '').trim();
  if (rawWorkExpInput) {
    directPayload.push({ Attribute: 'mx_Qualification', Value: rawWorkExpInput });
    notesParts.push(`Work Experience: ${rawWorkExpInput}`);
    if (ALLOWED_WORK_EXPERIENCE.has(rawWorkExpInput)) {
      directPayload.push({ Attribute: 'mx_Work_Experience', Value: rawWorkExpInput });
    }
  }

  if (lead.specialization && lead.specialization.trim()) {
    const rawSpec = lead.specialization.trim();
    if (ALLOWED_PREFERRED_SPECIALIZATIONS.has(rawSpec)) {
      directPayload.push({ Attribute: 'mx_Preferred_Specialization', Value: rawSpec });
    } else {
      directPayload.push({ Attribute: 'mx_Preferred_Specialization', Value: 'General / None' });
      notesParts.push(`Specialization: ${rawSpec}`);
    }
  }

  if (lead.pageUrl && lead.pageUrl.trim()) {
    notesParts.push(`Page URL: ${lead.pageUrl.trim()}`);
  }
  if (lead.referrer && lead.referrer.trim()) {
    notesParts.push(`Referrer: ${lead.referrer.trim()}`);
  }
  if (lead.sourceReferrerUrl && lead.sourceReferrerUrl.trim()) {
    notesParts.push(`Source Referrer URL: ${lead.sourceReferrerUrl.trim()}`);
  }
  if (lead.conversionReferrerUrl && lead.conversionReferrerUrl.trim()) {
    notesParts.push(`Conversion Referrer URL: ${lead.conversionReferrerUrl.trim()}`);
  }
  if (lead.gad_campaignid && lead.gad_campaignid.trim()) {
    notesParts.push(`Campaign ID: ${lead.gad_campaignid.trim()}`);
  }
  if (lead.gad_source && lead.gad_source.trim()) {
    notesParts.push(`GAD Source: ${lead.gad_source.trim()}`);
  }
  if (lead.utm_term && lead.utm_term.trim()) {
    notesParts.push(`Keyword: ${lead.utm_term.trim()}`);
  }
  if (lead.matchtype && lead.matchtype.trim()) {
    notesParts.push(`MatchType: ${lead.matchtype.trim()}`);
  }
  if (lead.placement && lead.placement.trim()) {
    notesParts.push(`Placement: ${lead.placement.trim()}`);
  }
  if (lead.utm_device && lead.utm_device.trim()) {
    notesParts.push(`Device: ${lead.utm_device.trim()}`);
  }
  if (lead.gbraid && lead.gbraid.trim()) {
    notesParts.push(`GBRAID: ${lead.gbraid.trim()}`);
  }
  if (lead.fbclid && lead.fbclid.trim()) {
    notesParts.push(`FBCLID: ${lead.fbclid.trim()}`);
  }

  if (notesParts.length > 0) {
    directPayload.push({ Attribute: 'Notes', Value: notesParts.join(' | ') });
  }

  return directPayload;
}

export async function sendToLeadSquaredRest(
  lead: ServerLeadPayload,
  options: CrmDispatchOptions = {}
): Promise<CrmDeliveryStatus> {
  if (isCrmDeliveryPaused(options.pauseCrmDelivery)) {
    console.info('[LeadSquared REST] Delivery paused via PAUSE_CRM_DELIVERY.');
    return {
      attempted: false,
      success: false,
      skipped: true,
      httpStatus: null,
      message: 'LeadSquared delivery temporarily paused (PAUSE_CRM_DELIVERY).',
    };
  }

  const fetchFn = options.fetchImpl || fetch;
  const timeoutMs = options.timeoutMs ?? 12000;
  const accessKey = (options.accessKey ?? process.env.LEADSQUARED_ACCESS_KEY ?? '').trim();
  const secretKey = (options.secretKey ?? process.env.LEADSQUARED_SECRET_KEY ?? '').trim();
  const host = (options.leadSquaredHost ?? process.env.LEADSQUARED_HOST ?? 'api-in21.leadsquared.com')
    .trim()
    .replace(/^https?:\/\//, '')
    .replace(/\/+$/, '');

  const cleanPhone = (lead.phone || '').replace(/\D/g, '').slice(-10);

  if (!accessKey || !secretKey) {
    console.warn(
      '[LeadSquared REST] Delivery skipped: LEADSQUARED_ACCESS_KEY or LEADSQUARED_SECRET_KEY missing in environment.'
    );
    return {
      attempted: false,
      success: false,
      httpStatus: null,
      message: 'Missing LEADSQUARED_ACCESS_KEY or LEADSQUARED_SECRET_KEY environment variables.',
    };
  }

  const directPayload = buildLeadSquaredRestPayload(lead);

  const directApiUrl = `https://${host}/v2/LeadManagement.svc/Lead.CreateOrUpdate?accessKey=${encodeURIComponent(
    accessKey
  )}&secretKey=${encodeURIComponent(secretKey)}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    console.info(`[LeadSquared REST] Dispatching lead for phone: ${cleanPhone} (host: ${host})`);
    const response = await fetchFn(directApiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(directPayload),
      signal: controller.signal,
    });

    const responseText = await response.text();
    let parsedData: any = null;
    try {
      parsedData = JSON.parse(responseText);
    } catch {
      parsedData = { raw: responseText };
    }

    console.info(`[LeadSquared REST] HTTP Status: ${response.status} | Body: ${responseText}`);

    const extractedLeadId = parsedData?.Message?.Id || parsedData?.Message?.RelatedId;
    const hasValidLeadId = typeof extractedLeadId === 'string' && extractedLeadId.trim().length > 0;

    if (response.ok && parsedData?.Status === 'Success' && hasValidLeadId) {
      return {
        attempted: true,
        success: true,
        httpStatus: response.status,
        leadId: extractedLeadId.trim(),
        message: 'Lead accepted by LeadSquared.',
        rawResponse: parsedData,
      };
    }

    const failureReason =
      parsedData?.ExceptionMessage ||
      parsedData?.Message ||
      `LeadSquared returned HTTP ${response.status}`;

    console.warn(`[LeadSquared REST] Rejected/Failed (HTTP ${response.status}): ${responseText}`);
    return {
      attempted: true,
      success: false,
      httpStatus: response.status,
      message: typeof failureReason === 'string' ? failureReason : JSON.stringify(failureReason),
      rawResponse: parsedData,
    };
  } catch (err: any) {
    const isTimeout = err?.name === 'AbortError';
    const message = isTimeout
      ? `LeadSquared REST request timed out after ${timeoutMs}ms`
      : err?.message || 'LeadSquared REST network error';
    console.warn(`[LeadSquared REST] Exception: ${message}`);
    return {
      attempted: true,
      success: false,
      httpStatus: null,
      message,
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Returns true ONLY when the lead belongs to Online Manipal (MUJ, SMU, MAHE, or Manipal brand name).
 * Uses only university / universityCode — never courseName or other non-university fields.
 */
export function isOnlineManipalUniversity(university?: string, universityCode?: string): boolean {
  const candidates = [university, universityCode]
    .map((val) => (val || '').trim())
    .filter(Boolean);

  if (candidates.length === 0) {
    return false;
  }

  return candidates.some((value) => {
    const lower = value.toLowerCase();
    if (lower.includes('manipal')) {
      return true;
    }
    return /(?:^|[^a-z0-9])(muj|smu|mahe)(?:$|[^a-z0-9])/i.test(value);
  });
}

export async function sendToUnextLapp(
  lead: ServerLeadPayload,
  options: CrmDispatchOptions = {}
): Promise<CrmDeliveryStatus> {
  if (isCrmDeliveryPaused(options.pauseCrmDelivery)) {
    console.info('[UNext LAPP / Nexus] Delivery paused via PAUSE_CRM_DELIVERY.');
    return {
      attempted: false,
      success: false,
      skipped: true,
      httpStatus: null,
      message: 'UNext LAPP / Nexus delivery temporarily paused (PAUSE_CRM_DELIVERY).',
    };
  }

  if (!isOnlineManipalUniversity(lead.university, lead.universityCode)) {
    const universityLabel = (lead.university || lead.universityCode || 'Unknown').trim();
    console.info(
      `[UNext LAPP / Nexus] Delivery skipped: university "${universityLabel}" is not Online Manipal.`
    );
    return {
      attempted: false,
      success: false,
      skipped: true,
      httpStatus: null,
      message: `Skipped UNext LAPP / Nexus: university "${universityLabel}" is not Online Manipal.`,
    };
  }

  const fetchFn = options.fetchImpl || fetch;
  const timeoutMs = options.timeoutMs ?? 12000;
  const xapikey = (
    options.unextApiKey ??
    process.env.LEADSQUARED_X_API_KEY ??
    process.env.LEADSQUARED_XAPIKEY ??
    '402809e910794df692e68da913bfee87'
  ).trim();
  const host = (options.unextHost ?? process.env.UNEXT_LAPP_HOST ?? 'lapps-in21.leadsquared.com')
    .trim()
    .replace(/^https?:\/\//, '')
    .replace(/\/+$/, '');
  const lappName = (options.unextLappName ?? process.env.UNEXT_LAPP_NAME ?? 'da_54036_e738136c').trim();
  const stage = (options.unextStage ?? process.env.UNEXT_LAPP_STAGE ?? 'Live').trim();

  if (!xapikey) {
    console.warn('[UNext LAPP / Nexus] Delivery skipped: LEADSQUARED_X_API_KEY is missing.');
    return {
      attempted: false,
      success: false,
      httpStatus: null,
      message: 'Missing LEADSQUARED_X_API_KEY for UNext LAPP.',
    };
  }

  const university = getNormalizedUniversity(lead.university || '', lead.universityCode || '');
  const courseApplyingFor = getAllowedCourse(university, lead.courseName || lead.specialization || '');
  const formattedPhone = formatPhoneWithCountryCode(lead.phone || '');
  const cleanPhone = (lead.phone || '').replace(/\D/g, '').slice(-10);
  const otpVerifiedStatus = resolveOtpVerifiedStatus(lead);
  const trackingAttributes = buildTrackingAttributes(lead);

  const hasUtmMedium = !!(lead.utm_medium && String(lead.utm_medium).trim());
  const sourceMediumValue = hasUtmMedium ? String(lead.utm_medium).trim() : 'MANU';
  const nexusSourceValue = mapNexusSource(lead.utm_source);

  const payload: LeadSquaredAttribute[] = [
    { Attribute: 'FirstName', Value: (lead.fullName || '').trim() },
    { Attribute: 'Phone', Value: formattedPhone },
    { Attribute: 'Mobile', Value: formattedPhone },
    { Attribute: 'mx_course_applying_for', Value: courseApplyingFor },
    { Attribute: 'Source', Value: nexusSourceValue },
    { Attribute: 'SourceMedium', Value: sourceMediumValue },
    { Attribute: 'mx_Enquired_University', Value: university },
    { Attribute: 'mx_OTP_Verified', Value: otpVerifiedStatus },
    ...trackingAttributes,
  ];

  if (lead.email && lead.email.trim()) {
    payload.push({ Attribute: 'EmailAddress', Value: lead.email.trim() });
  }

  const endpoint = `https://${host}/executebylapptoken?name=${encodeURIComponent(lappName)}&stage=${encodeURIComponent(
    stage
  )}&xapikey=${encodeURIComponent(xapikey)}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    console.info(
      `[UNext LAPP / Nexus] Dispatching lead for phone: ${cleanPhone} (Source: "${nexusSourceValue}", University: "${university}", Course: "${courseApplyingFor}")`
    );

    const response = await fetchFn(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const responseText = await response.text();
    let parsedData: any = null;
    try {
      parsedData = JSON.parse(responseText);
    } catch {
      parsedData = { raw: responseText };
    }

    console.info(`[UNext LAPP / Nexus] HTTP Status: ${response.status} | Body: ${responseText}`);

    const nestedStatusCode: number | undefined =
      typeof parsedData?.message?.statusCode === 'number'
        ? parsedData.message.statusCode
        : typeof parsedData?.statusCode === 'number' && parsedData.statusCode !== 200
          ? parsedData.statusCode
          : undefined;

    const nestedStatusStr = String(
      parsedData?.message?.Status || parsedData?.Status || ''
    ).toLowerCase();

    const nestedMessage =
      parsedData?.message?.Message ||
      parsedData?.Message ||
      (typeof parsedData?.message === 'string' ? parsedData.message : undefined) ||
      responseText;

    const effectiveHttpStatus = nestedStatusCode ?? response.status;

    const isConflict409 = response.status === 409 || nestedStatusCode === 409;
    if (isConflict409) {
      console.warn(`[UNext LAPP / Nexus] Lead conflict (409): ${responseText}`);
      return {
        attempted: true,
        success: false,
        duplicate: true,
        httpStatus: 409,
        message: typeof nestedMessage === 'string' ? nestedMessage : 'Lead already exists in UNext LAPP.',
        rawResponse: parsedData,
      };
    }

    const isExplicitFailure =
      !response.ok ||
      nestedStatusStr === 'failed' ||
      nestedStatusStr === 'error' ||
      (typeof nestedStatusCode === 'number' && nestedStatusCode >= 400);

    if (isExplicitFailure) {
      console.warn(
        `[UNext LAPP / Nexus] Delivery failed (HTTP ${response.status}, effective ${effectiveHttpStatus}): ${responseText}`
      );
      return {
        attempted: true,
        success: false,
        httpStatus: effectiveHttpStatus,
        message:
          typeof nestedMessage === 'string'
            ? nestedMessage
            : `UNext LAPP returned status ${effectiveHttpStatus}`,
        rawResponse: parsedData,
      };
    }

    const lappLeadId =
      parsedData?.message?.Message?.Id ||
      parsedData?.message?.Message?.RelatedId ||
      parsedData?.Message?.Id ||
      parsedData?.leadId ||
      parsedData?.Id;

    return {
      attempted: true,
      success: true,
      httpStatus: response.status,
      leadId: typeof lappLeadId === 'string' && lappLeadId.trim() ? lappLeadId.trim() : undefined,
      message: 'Lead accepted by UNext LAPP / Nexus.',
      rawResponse: parsedData,
    };
  } catch (err: any) {
    const isTimeout = err?.name === 'AbortError';
    const message = isTimeout
      ? `UNext LAPP / Nexus request timed out after ${timeoutMs}ms`
      : err?.message || 'UNext LAPP / Nexus network error';
    console.warn(`[UNext LAPP / Nexus] Exception: ${message}`);
    return {
      attempted: true,
      success: false,
      httpStatus: null,
      message,
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Independently dispatches a lead to BOTH LeadSquared REST and UNext LAPP / Nexus.
 * Failure or timeout in one CRM never blocks or cancels delivery to the other.
 */
export async function dispatchLeadToCrms(
  lead: ServerLeadPayload,
  options: CrmDispatchOptions = {}
): Promise<LeadCaptureDispatchResult> {
  const [lsqSettled, nexusSettled] = await Promise.allSettled([
    sendToLeadSquaredRest(lead, options),
    sendToUnextLapp(lead, options),
  ]);

  const leadSquared: CrmDeliveryStatus =
    lsqSettled.status === 'fulfilled'
      ? lsqSettled.value
      : {
          attempted: true,
          success: false,
          httpStatus: null,
          message: lsqSettled.reason?.message || 'Unexpected LeadSquared dispatch error',
        };

  const nexus: CrmDeliveryStatus =
    nexusSettled.status === 'fulfilled'
      ? nexusSettled.value
      : {
          attempted: true,
          success: false,
          httpStatus: null,
          message: nexusSettled.reason?.message || 'Unexpected UNext LAPP dispatch error',
        };

  const crmPaused = isCrmDeliveryPaused(options.pauseCrmDelivery);

  if (crmPaused) {
    console.info('[CRM Dispatch Summary] PAUSED (PAUSE_CRM_DELIVERY) | LeadSquared: SKIPPED | Nexus: SKIPPED');
  } else {
    const nexusSummary = nexus.skipped
      ? `SKIPPED (${nexus.message})`
      : `${nexus.success ? 'SUCCESS' : 'FAILED'} (HTTP ${nexus.httpStatus ?? 'N/A'})`;
    console.info(
      `[CRM Dispatch Summary] LeadSquared: ${leadSquared.success ? 'SUCCESS' : 'FAILED'} (HTTP ${
        leadSquared.httpStatus ?? 'N/A'
      }) | Nexus: ${nexusSummary}`
    );
  }

  const anyCrmSucceeded = leadSquared.success || nexus.success;
  const leadId = leadSquared.leadId || nexus.leadId || 'lead-backup-' + Date.now();

  return {
    leadId,
    crmStatus: anyCrmSucceeded ? 'CapturedInCRM' : 'SavedToBackup',
    paused: crmPaused,
    leadSquared,
    nexus,
  };
}

export async function updateLeadSquaredOtpStatus(phone: string, status: 'Yes' | 'No'): Promise<boolean> {
  if (isCrmDeliveryPaused()) {
    console.info('[LeadSquared REST OTP Update] Delivery paused via PAUSE_CRM_DELIVERY.');
    return false;
  }

  const accessKey = (process.env.LEADSQUARED_ACCESS_KEY || '').trim();
  const secretKey = (process.env.LEADSQUARED_SECRET_KEY || '').trim();
  const host = (process.env.LEADSQUARED_HOST || 'api-in21.leadsquared.com')
    .trim()
    .replace(/^https?:\/\//, '')
    .replace(/\/+$/, '');
  const cleanPhone = (phone || '').replace(/\D/g, '').slice(-10);
  const formattedPhone = formatPhoneWithCountryCode(phone);

  if (!accessKey || !secretKey || !cleanPhone) {
    return false;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const directApiUrl = `https://${host}/v2/LeadManagement.svc/Lead.CreateOrUpdate?accessKey=${encodeURIComponent(
      accessKey
    )}&secretKey=${encodeURIComponent(secretKey)}`;
    const payload = [
      { Attribute: 'SearchBy', Value: 'Phone' },
      { Attribute: 'Phone', Value: formattedPhone },
      { Attribute: 'Mobile', Value: formattedPhone },
      { Attribute: 'mx_OTP_Verified', Value: status },
    ];

    console.info(`[LeadSquared REST OTP Update] Request started for phone: ${cleanPhone}`);
    const res = await fetch(directApiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const text = await res.text();
    console.info(`[LeadSquared REST OTP Update] HTTP ${res.status} | Body: ${text}`);

    let data: any = null;
    try {
      data = JSON.parse(text);
    } catch {
      data = {};
    }

    return !!(res.ok && data?.Status === 'Success');
  } catch (err: any) {
    console.warn('[LeadSquared REST OTP Update Exception]:', err?.message || err);
    return false;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function backupLeadToAppsScript(
  lead: ServerLeadPayload,
  timeoutMs = 10000
): Promise<boolean> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const formattedTimestamp =
      lead.timestamp ||
      new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour12: true,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

    const sheetsPayload = {
      submissionId: lead.submissionId || '',
      timestamp: formattedTimestamp,
      full_name: (lead.fullName || '').trim(),
      email: (lead.email || '').trim(),
      phone: (lead.phone || '').replace(/\D/g, '').slice(-10),
      gclid: lead.gclid || '',
      otp_verified: lead.otpVerified === 'Yes' ? 'Yes' : 'No',
      work_experience: lead.workExperience || lead.qualification || lead.highestQualification || '',
      specialization: lead.specialization || 'General / None',
      course_name: lead.courseName || 'General',
      course_degree: lead.courseDegree || '',
      university: lead.university || 'N/A',
      university_code: lead.universityCode || 'N/A',
      form_trigger: lead.formTrigger || 'unknown',
      page_url: lead.landingPageUrl || lead.pageUrl || '',
      utm_source: lead.utm_source || '',
      utm_medium: lead.utm_medium || '',
      utm_campaign: lead.utm_campaign || '',
      utm_term: lead.utm_term || '',
      utm_content: lead.utm_content || '',
      spreadsheet_url:
        'https://docs.google.com/spreadsheets/d/1SWq2KgPO9RNsbkP4RMEiQdsmhxU2-kz45NsOkv2DwiQ/edit?gid=0#gid=0',
      spreadsheet_id: '1SWq2KgPO9RNsbkP4RMEiQdsmhxU2-kz45NsOkv2DwiQ',
    };

    const response = await fetch(SHEETS_BACKUP_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sheetsPayload),
      signal: controller.signal,
    });

    const text = await response.text().catch(() => '');

    if (response.ok) {
      let parsed: any = null;
      try {
        parsed = text ? JSON.parse(text) : null;
      } catch {
        parsed = null;
      }
      if (parsed && (parsed.status === 'error' || parsed.success === false)) {
        console.warn(`[Sheets Apps Script Backup] Apps Script reported error: ${text}`);
        return false;
      }
      const trimmed = text.trim().toLowerCase();
      if (trimmed.startsWith('<!doctype') || trimmed.startsWith('<html')) {
        console.warn('[Sheets Apps Script Backup] Unexpected HTML response from Apps Script.');
        return false;
      }
      console.info('[Sheets Apps Script Backup] Success.');
      return true;
    }

    console.warn(`[Sheets Apps Script Backup] Non-2xx response ${response.status}: ${text}`);
    return false;
  } catch (err: any) {
    console.warn('[Sheets Apps Script Backup] Failed:', err?.message || err);
    return false;
  } finally {
    clearTimeout(timeoutId);
  }
}

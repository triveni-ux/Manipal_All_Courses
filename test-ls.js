const lead = {
  fullName: 'Flashing Wendders',
  phone: '9353588449',
  email: 'flayh.wenders@example.com',
  courseName: 'Online MBA in Marketing Management',
  utm_source: 'paid',
  utm_medium: 'googlesearch',
  utm_campaign: 'ind_google_nbsearch_lg_hit_muj_mba_spln',
  utm_adgroup: 'project_management',
  utm_content: '817415977627',
  matchtype: 'p',
  utm_device: 'c',
  utm_term: 'project management degree',
  gclid: 'Cj0KCQjw8JPVBhD-ARIsAO691sH5xCEySWsu3Gy7TmY334BCxYD3O08SpDSqAJ9ZCBM2nzGNOlLrzasaAiRYEALw_wcB',
  landingPageUrl: 'https://admissions.marvelleducation.com/mba/marketing-management',
  referrer: 'https://google.com'
};

const accessKey = process.env.LEADSQUARED_ACCESS_KEY?.trim();
const secretKey = process.env.LEADSQUARED_SECRET_KEY?.trim();

const fullNameParts = (lead.fullName || "").trim().split(/\s+/);
const firstName = fullNameParts[0] || "";
const lastName = fullNameParts.slice(1).join(" ") || "";

const leadAttributes = [
  { Attribute: "FirstName", Value: firstName },
  { Attribute: "LastName", Value: lastName },
  { Attribute: "EmailAddress", Value: lead.email?.trim() || "" },
  { Attribute: "Phone", Value: lead.phone?.replace(/\D/g, '') || "" },
  { Attribute: "Source", Value: lead.utm_source || "Google" },
  { Attribute: "mx_Course", Value: lead.courseName || lead.specialization || "Sample Course" },
  { Attribute: "mx_UTM_Source", Value: lead.utm_source || "" },
  { Attribute: "mx_UTM_Medium", Value: lead.utm_medium || "" },
  { Attribute: "mx_UTM_Campaign", Value: lead.utm_campaign || "" },
  { Attribute: "mx_UTM_AdGroup", Value: lead.utm_adgroup || lead.placement || "" },
  { Attribute: "mx_UTM_Content", Value: lead.utm_content || "" },
  { Attribute: "mx_UTM_MatchType", Value: lead.matchtype || "" },
  { Attribute: "mx_UTM_Device", Value: lead.utm_device || "" },
  { Attribute: "mx_UTM_Term", Value: lead.utm_term || "" },
  { Attribute: "mx_GCLID", Value: lead.gclid || "" },
  { Attribute: "mx_Page_URL", Value: lead.landingPageUrl || lead.pageUrl || "" },
  { Attribute: "ConversionReferrerURL", Value: lead.landingPageUrl || lead.conversionReferrerUrl || "" },
  { Attribute: "SourceReferrerURL", Value: lead.referrer || lead.sourceReferrerUrl || "" }
];

console.log("PAYLOAD:");
console.log(JSON.stringify(leadAttributes, null, 2));

const endpoint = `https://api-in21.leadsquared.com/v2/LeadManagement.svc/Lead.Capture?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}`;

fetch(endpoint, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json"
  },
  body: JSON.stringify(leadAttributes)
}).then(async r => {
  console.log("STATUS:", r.status, r.statusText);
  const data = await r.json();
  console.log("RESPONSE:", JSON.stringify(data, null, 2));
});

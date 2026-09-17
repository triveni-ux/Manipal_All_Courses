const leadAttributes = [
  { Attribute: "FirstName", Value: "Test" },
  { Attribute: "EmailAddress", Value: "test@example.com" },
  { Attribute: "ConversionReferrerURL", Value: "https://google.com" }
];
const accessKey = process.env.LEADSQUARED_ACCESS_KEY?.trim();
const secretKey = process.env.LEADSQUARED_SECRET_KEY?.trim();
const endpoint = `https://api-in21.leadsquared.com/v2/LeadManagement.svc/Lead.Capture?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}`;
fetch(endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(leadAttributes)
}).then(async r => console.log(await r.json()));

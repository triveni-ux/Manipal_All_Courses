const accessKey = process.env.LEADSQUARED_ACCESS_KEY?.trim();
const secretKey = process.env.LEADSQUARED_SECRET_KEY?.trim();
const endpoint = `https://api-in21.leadsquared.com/v2/LeadManagement.svc/Leads.Get?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}`;

fetch(endpoint, {
  method: 'POST',
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ "Parameter": { "LookupName": "Phone", "LookupValue": "+91-9999888877" }})
}).then(async r => console.log(await r.json()));

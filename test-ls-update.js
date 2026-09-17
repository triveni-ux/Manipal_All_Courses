const leadAttributes = [
  { Attribute: "FirstName", Value: "Updated Through Code" },
];
const accessKey = process.env.LEADSQUARED_ACCESS_KEY?.trim();
const secretKey = process.env.LEADSQUARED_SECRET_KEY?.trim();

const endpointUpdate = `https://api-in21.leadsquared.com/v2/LeadManagement.svc/Lead.Update?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}&leadId=ac179013-c798-43ec-a5ee-ba2bd0fc31c8`;

fetch(endpointUpdate, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(leadAttributes)
}).then(async r => {
  console.log(r.status);
  console.log(await r.json());
});

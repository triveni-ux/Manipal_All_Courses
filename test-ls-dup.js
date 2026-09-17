const accessKey = process.env.LEADSQUARED_ACCESS_KEY?.trim();
const secretKey = process.env.LEADSQUARED_SECRET_KEY?.trim();

// Try to create a lead specifically with Lead.Create? Wait, does Lead.Capture throw MXDuplicateEntityException if the phone exists?
// Let's create a lead, then create it again using Lead.Create.
const endpoint = `https://api-in21.leadsquared.com/v2/LeadManagement.svc/Lead.Create?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}`;
const leadAttributes = [
  { Attribute: "FirstName", Value: "Duplicate Test Create" },
  { Attribute: "EmailAddress", Value: "test-duplicate-2023@example.com" },
  { Attribute: "Phone", Value: "9999888877" }
];
fetch(endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(leadAttributes)
}).then(async r => {
  const data = await r.json();
  console.log("First Create:", data);
  fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(leadAttributes)
  }).then(async r2 => {
    const data2 = await r2.json();
    console.log("Second Create:", data2);
  });
});

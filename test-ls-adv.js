const accessKey = process.env.LEADSQUARED_ACCESS_KEY?.trim();
const secretKey = process.env.LEADSQUARED_SECRET_KEY?.trim();
const endpoint = `https://api-in21.leadsquared.com/v2/LeadManagement.svc/Leads.AdvancedSearch?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}`;

const body = {
    "SearchParameters": {
        "SearchParameter": [
            {
                "Condition": "EndsWith",
                "Value": "9353588449",
                "ColumnName": "Phone"
            }
        ]
    }
};
fetch(endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body)
}).then(async r => {
  console.log(r.status);
  const text = await r.text();
  console.log(text.substring(0, 500));
});

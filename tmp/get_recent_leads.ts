import fetch from "node-fetch";

const accessKey = process.env.LEADSQUARED_ACCESS_KEY?.trim() || "";
const secretKey = process.env.LEADSQUARED_SECRET_KEY?.trim() || "";

async function getRecentLeads() {
  const endpoint = `https://api-in21.leadsquared.com/v2/LeadManagement.svc/Leads.GetRecent?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}`;
  
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        Parameter: {
          PageIndex: 1,
          PageSize: 100
        }
      })
    });
    
    if (!response.ok) {
      console.error("HTTP error:", response.status, response.statusText);
      return;
    }
    
    const data = await response.json();
    console.log("Total recent leads returned:", Array.isArray(data) ? data.length : "Not an array");
    
    if (Array.isArray(data)) {
      data.slice(0, 30).forEach((lead: any, idx: number) => {
        console.log(`[${idx + 1}] ID: ${lead.ProspectID} | Name: ${lead.FirstName} ${lead.LastName} | Phone: ${lead.Phone} | Email: ${lead.EmailAddress} | Created: ${lead.CreatedOn} | Modified: ${lead.ModifiedOn} | Source: ${lead.Source}`);
      });
    } else {
      console.log(JSON.stringify(data, null, 2));
    }
  } catch (err) {
    console.error("Failed to fetch recent leads:", err);
  }
}

getRecentLeads();

const accessKey = process.env.LEADSQUARED_ACCESS_KEY?.trim();
const secretKey = process.env.LEADSQUARED_SECRET_KEY?.trim();

const payload1 = [
  { Attribute: "FirstName", Value: "New Tester" },
  { Attribute: "EmailAddress", Value: "new-tester-2099@example.com" },
  { Attribute: "Phone", Value: "9988776654" } // Should be new
];

const payload2 = [
  { Attribute: "FirstName", Value: "Updated Duplicate Tester" },
  { Attribute: "EmailAddress", Value: "test-duplicate-2023@example.com" },
  { Attribute: "Phone", Value: "9999888877" } // Already exists
];

const testLead = async (payload, title) => {
  console.log(`\n=== Testing: ${title} ===`);
  const r = await fetch("http://localhost:3000/api/leadsquared/capture", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: payload.find(p => p.Attribute === "FirstName").Value,
      email: payload.find(p => p.Attribute === "EmailAddress").Value,
      phone: payload.find(p => p.Attribute === "Phone").Value,
      courseName: "Test Course"
    })
  });
  const data = await r.json();
  console.log(data);
};

testLead(payload1, "New Phone Number").then(() => testLead(payload2, "Existing Phone Number"));

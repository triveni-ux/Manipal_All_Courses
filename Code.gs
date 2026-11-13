function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // ==========================================
    // CHANGED/ADDED: submissionId deduplication check
    // ==========================================
    var submissionId = data.submissionId;
    if (submissionId) {
      var finder = sheet.createTextFinder(submissionId);
      var results = finder.findAll();
      if (results && results.length > 0) {
        return ContentService.createTextOutput(JSON.stringify({ status: "success", duplicate: true }))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }
    // ==========================================

    var timestamp = data.timestamp || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    
    // Existing row append preserving all existing columns
    sheet.appendRow([
      timestamp,
      data.full_name || "",
      data.email || "",
      data.phone || "",
      data.work_experience || "",
      data.specialization || "",
      data.course_name || "",
      data.course_degree || "",
      data.university || "",
      data.university_code || "",
      data.form_trigger || "",
      data.page_url || "",
      data.utm_source || "",
      data.utm_medium || "",
      data.utm_campaign || "",
      data.utm_term || "",
      data.utm_content || "",
      data.spreadsheet_url || "",
      data.spreadsheet_id || "",
      // ==========================================
      // CHANGED/ADDED: submissionId stored in final column
      // ==========================================
      submissionId || ""
    ]);

    // Existing email notification logic (preserved)
    try {
      var emailRecipients = "marvellleads@gmail.com, analytics@unifiedplatforms.com, manoj@marvelleducation.com";
      var subject = "New Lead Captured: " + (data.full_name || "Unknown");
      var body = "New lead details:\n\n" +
                 "Name: " + (data.full_name || "") + "\n" +
                 "Phone: " + (data.phone || "") + "\n" +
                 "Email: " + (data.email || "") + "\n" +
                 "Course: " + (data.course_name || "") + "\n" +
                 "University: " + (data.university || "") + "\n" +
                 "Page URL: " + (data.page_url || "") + "\n" +
                 "UTM Source: " + (data.utm_source || "") + "\n" +
                 "UTM Medium: " + (data.utm_medium || "") + "\n" +
                 "UTM Campaign: " + (data.utm_campaign || "") + "\n" +
                 "UTM Term: " + (data.utm_term || "") + "\n" +
                 "UTM Content: " + (data.utm_content || "") + "\n" +
                 "Submission ID: " + (submissionId || "N/A");
      MailApp.sendEmail(emailRecipients, subject, body);
    } catch (emailErr) {
      console.warn("Email notification error:", emailErr);
    }

    return ContentService.createTextOutput(JSON.stringify({ status: "success", duplicate: false }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

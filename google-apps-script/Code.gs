const SPREADSHEET_ID = "1maT0IZc9zvdH2ciypTZ1bK9dZdF1TeJnsy6TvAfn3W4";
const SHEET_NAME = "Registrations";

function doPost(e) {
  try {
    const data = e.parameter || {};
    if (data.website) return jsonResponse({ ok: false, message: "Spam rejected" });

    const name = clean(data.fullName, 80);
    const mobile = clean(data.mobile, 10);
    const city = clean(data.city, 60);
    if (!name || !/^[6-9][0-9]{9}$/.test(mobile) || !city) {
      return jsonResponse({ ok: false, message: "Invalid required fields" });
    }

    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    if (!sheet) throw new Error("Registration sheet not found");

    LockService.getScriptLock().tryLock(10000);
    sheet.appendRow([
      new Date(),
      name,
      mobile,
      clean(data.email, 120),
      city,
      clean(data.dateOfBirth, 10),
      clean(data.anniversary, 10),
      clean(data.consent, 3),
      clean(data.source, 40)
    ]);
    SpreadsheetApp.flush();
    LockService.getScriptLock().releaseLock();
    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, message: String(error.message || error) });
  }
}

function doGet() {
  return jsonResponse({ ok: true, service: "Kapoor PWA Registration" });
}

function clean(value, maxLength) {
  return String(value || "").trim().replace(/[<>]/g, "").slice(0, maxLength);
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

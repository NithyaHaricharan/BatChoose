/**
 * CMX bat builder: saves each order request from the website into this Google Sheet.
 *
 * Setup (once):
 * 1. Open the "CMX bat orders" Google Sheet, then Extensions > Apps Script.
 * 2. Replace everything in Code.gs with this file and click Save.
 * 3. Deploy > New deployment > type "Web app".
 *    Execute as: Me. Who has access: Anyone. Click Deploy and allow access.
 * 4. Copy the Web app URL (ends in /exec) into formEndpoint in index.html.
 *
 * After changing this script, use Deploy > Manage deployments > Edit > New version,
 * so the same URL keeps working.
 */

const SHEET_NAME = 'Orders';
const NOTIFY_EMAIL = ''; // optional: put your email here to get an email for every new request

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (!d.name || !d.email) return json({ ok: false, error: 'Missing name or email' });
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    sheet.appendRow([
      new Date(), clean(d.ref), 'New', clean(d.name), clean(d.email), clean(d.phone),
      clean(d.delivery), clean(d.notes), clean(d.willow), clean(d.size), clean(d.weight),
      clean(d.profile), Number(d.edge) || '', Number(d.spine) || '', clean(d.toe),
      clean(d.handle), clean(d.grip), clean(d.sticker), clean(d.bladeName), clean(d.knock),
      clean(d.extras), Number(d.total) || '', clean(d.summary)
    ]);
    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, 'New CMX bat request ' + clean(d.ref), String(d.summary || ''));
    }
    return json({ ok: true, ref: d.ref });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json({ ok: true, service: 'CMX bat orders' });
}

/* Text only: stops a value starting with = + - @ from running as a formula. */
function clean(v) {
  const s = String(v == null ? '' : v).slice(0, 4000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

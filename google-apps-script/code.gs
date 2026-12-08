/**
 * Shashika & Hasini Engagement: RSVP + Wishes -> Google Sheets
 *
 * Spreadsheet:
 * https://docs.google.com/spreadsheets/d/1MpI2QCl6a_U4IdZaaMZ0aow1W4ndkU6Q4Po0I7-cBwY/edit
 *
 * The "RSVP" and "Wishes" tabs (and their header rows) are created automatically
 * on the first submission.
 *
 * Deploy: Deploy > New deployment > Web app
 *   Execute as: Me
 *   Who has access: Anyone
 * Then paste the /exec URL into src/googleSheets.ts (GOOGLE_SCRIPT_URL).
 *
 * The site sends: POST sheet=rsvp|wishes, payload=<JSON>
 */

const SPREADSHEET_ID = '1MpI2QCl6a_U4IdZaaMZ0aow1W4ndkU6Q4Po0I7-cBwY';
const TIME_ZONE = 'Asia/Colombo';

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Timestamp', 'Name', 'Status', 'Guests', 'Message', 'Invite Type', 'Submitted At (ISO)'],
    row: (p) => [p.name, p.status, p.guestCount, p.message, p.inviteType, p.submittedAt],
  },
  wishes: {
    name: 'Wishes',
    headers: ['Timestamp', 'Name', 'Wish', 'Submitted At (ISO)'],
    row: (p) => [p.name, p.wish, p.submittedAt],
  },
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const params = (e && e.parameter) || {};
    const key = String(params.sheet || '').trim().toLowerCase();
    const config = SHEETS[key];
    if (!config) {
      return jsonResponse_({ ok: false, error: 'Invalid sheet. Use rsvp or wishes.' });
    }

    const payload = JSON.parse(params.payload || '{}');
    const sheet = getSheet_(config);
    const now = Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd HH:mm:ss');
    const values = [now].concat(config.row(payload).map(clean_));

    sheet.appendRow(values);
    return jsonResponse_({ ok: true, sheet: config.name });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String((err && err.message) || err) });
  } finally {
    try { lock.releaseLock(); } catch (ignored) {}
  }
}

function doGet() {
  return jsonResponse_({ ok: true, service: 'shashika-hasini-engagement', time: new Date().toISOString() });
}

function getSheet_(config) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName(config.name) || ss.insertSheet(config.name);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(config.headers);
    const header = sheet.getRange(1, 1, 1, config.headers.length);
    header.setFontWeight('bold').setBackground('#EDE7D6');
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, config.headers.length);
  }
  return sheet;
}

// Trim, cap length, and stop values starting with = + - @ being run as formulas.
function clean_(value) {
  if (value === null || value === undefined) return '';
  let s = String(value).trim().slice(0, 2000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function jsonResponse_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

// Run this once from the editor (select "setup" > Run) to create both tabs and
// grant the script permission to edit the spreadsheet.
function setup() {
  Object.keys(SHEETS).forEach((k) => getSheet_(SHEETS[k]));
}

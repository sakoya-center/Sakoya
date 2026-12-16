/**
 * מבט מהצמרת: דשבורד הרשמות פרטי של סקויה
 * פרויקט נפרד מסקריפט ההרשמה. קורא בלבד, לא משנה דבר בגיליון.
 * פריסה: אפליקציית אינטרנט, Execute as: User accessing, Who has access: Anyone with a Google account
 * הגישה בפועל: רק המיילים ברשימה, ורק מי שיש לו הרשאת צפייה בגיליון.
 */
const SHEET_ID = '1OpKbIsdQ3oPkY43xG89zJTFHwbudQY7IOm0X-Ommc9s';
const ALLOWED = [
  'main@sakoya-center.com',
  'liranahar@gmail.com',
  'yaelciffer@gmail.com'
];

function doGet() {
  if (!isAllowed_()) {
    return HtmlService.createHtmlOutput('<div dir="rtl" style="font-family:Arial;padding:40px;text-align:center">אין לחשבון הזה הרשאה לדף.</div>');
  }
  return HtmlService.createHtmlOutputFromFile('Dashboard')
    .setTitle('מבט מהצמרת · הרשמות סקויה')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** נקרא מהדף. מחזיר את הנתונים כמחרוזת JSON. */
function getData() {
  if (!isAllowed_()) throw new Error('אין הרשאה');

  const ss = SpreadsheetApp.openById(SHEET_ID);
  const regs = readTab_(ss, 'הרשמות', ['קוד ביטול']); // קודי הביטול לא יוצאים מהגיליון
  const events = readTab_(ss, 'אירועים', []);
  return JSON.stringify({
    regs: regs.rows,
    events: events.rows,
    sheetUrl: ss.getUrl(),
    regsGid: regs.gid,
    eventsGid: events.gid,
    followups: getFollowups_(),
    me: Session.getActiveUser().getEmail(),
    serverTime: new Date().toISOString()
  });
}

/** סימון "דיברנו" לשורה (נשמר בהגדרות הפרויקט, לא בגיליון). */
function setFollowup(id, done, note) {
  if (!isAllowed_()) throw new Error('אין הרשאה');
  id = String(id || '').trim();
  if (!id) throw new Error('חסר מזהה');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const all = getFollowups_();
    if (done || (note && String(note).trim())) {
      all[id] = {
        done: !!done,
        note: String(note || '').slice(0, 500),
        by: Session.getActiveUser().getEmail(),
        at: new Date().toISOString()
      };
    } else {
      delete all[id];
    }
    PropertiesService.getScriptProperties().setProperty('followups', JSON.stringify(all));
    return JSON.stringify(all);
  } finally {
    lock.releaseLock();
  }
}

function getFollowups_() {
  try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('followups') || '{}'); }
  catch (e) { return {}; }
}

function isAllowed_() {
  const me = (Session.getActiveUser().getEmail() || '').toLowerCase();
  return ALLOWED.indexOf(me) !== -1;
}

function readTab_(ss, name, omit) {
  const sh = ss.getSheetByName(name);
  if (!sh) return { rows: [], gid: null };
  const values = sh.getDataRange().getDisplayValues();
  const head = values.shift().map(function (h) { return String(h).trim(); });
  const rows = [];
  values.forEach(function (r, i) {
    if (!r.some(function (c) { return String(c).trim() !== ''; })) return;
    const o = { _row: i + 2 };
    head.forEach(function (h, j) {
      if (h && omit.indexOf(h) === -1) o[h] = String(r[j]).trim();
    });
    rows.push(o);
  });
  return { rows: rows, gid: sh.getSheetId() };
}

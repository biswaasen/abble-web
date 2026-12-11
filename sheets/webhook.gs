const TAB = 'Early list';

function doPost(e) {
  const out = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  let d;
  try {
    d = JSON.parse(e.postData.contents);
  } catch (err) {
    return out({ ok: false, error: 'bad json' });
  }
  const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
  if (!secret || d.secret !== secret) return out({ ok: false, error: 'unauthorised' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(TAB) || ss.insertSheet(TAB);
    if (sh.getLastRow() === 0) sh.appendRow(['When', 'Email', 'Source', 'Page', 'Country']);
    const email = String(d.email || '').toLowerCase().trim();
    const last = sh.getLastRow();
    const seen = last > 1 && sh.getRange(2, 2, last - 1, 1).getValues().some((r) => r[0] === email);
    if (!seen) sh.appendRow([d.at || new Date().toISOString(), email, d.source || '', d.page || '', d.country || '']);
    return out({ ok: true, duplicate: seen });
  } finally {
    lock.releaseLock();
  }
}

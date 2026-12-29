/**
 * GÜTE — Google Apps Script backend (waitlist + Order Now)
 *
 * Website → this script:
 *   action "order"  → Orders tab, order number, confirmation email, team alert
 *   (no action)     → Waitlist tab (+ forward to Kit if configured)
 *
 * ── SETUP / UPDATE ────────────────────────────────────────────────
 * See ORDERS_SETUP.md (orders) and KIT_SETUP.md (Kit). In short:
 * 1. Paste this whole file into the Apps Script editor, Save.
 * 2. Run `installTriggers` once (Run ▸ installTriggers) and approve access
 *    (it needs Sheets + Gmail send permission).
 * 3. Deploy ▸ Manage deployments ▸ edit ▸ Version: New version ▸ Deploy.
 *    (Same URL, so the website needs no change.)
 * ──────────────────────────────────────────────────────────────────
 */

const SPREADSHEET_ID = '1tM2ijmlkSNwzbySytGK9mFs1aWdkFCRh6SCKoiqpAEo';
const TZ = 'America/New_York';

/* ═══════════════ ORDER SETTINGS — edit these ═══════════════ */
// Keep ITEMS + COUNTIES in sync with _data/shop.js on the website.
// The script recalculates prices itself; it never trusts the browser total.
const ITEMS = {
  crunch: { name: 'GÜTE Crunch · Belgian (2 bars)', price: 5,  packs: 1 },
  cookie: { name: 'Gute Cookie (4-pack)',             price: 8,  packs: 1 },
  sticks: { name: 'Sticks (6-pack)',                  price: 7,  packs: 1 },
  box:    { name: 'Holiday box (12 Crunch bars)',          price: 34, packs: 6 },
};
// The Güte Dozen: when an order carries flavor picks (boxPicks), the box line
// uses this name and lists them. Orders without picks stay "Holiday box".
const BOX_PICK_NAME = 'The Güte Dozen (12 Crunch bars)';
const BOX_SIZE      = 12;    // bars per box, picked in pairs
const BOX_FLAVORS   = { original: 'Original', blueberry: 'Blueberry', cranberry: 'Cranberry', strawberry: 'Strawberry', lemon: 'Lemon' };
const COUNTIES     = ['Essex', 'Hudson', 'Passaic', 'Morris', 'Union']; // PLACEHOLDER — confirm
const WEEKLY_CAP   = 40;     // packs per week (holiday box = 6). PLACEHOLDER — confirm
const MAX_QTY      = 20;     // per item per order
const HOLD_HOURS   = 48;     // unpaid orders released after this
const DELIVER_DAYS = 14;     // hand delivery promise, counted from payment
const VENMO        = 'gutefoods';
const ZELLE        = 'contact@thegutecompany.com or 732-319-2899';
const REPLY_TO     = 'contact@thegutecompany.com';
const NOTIFY_TO    = 'contact@thegutecompany.com'; // "new order" alerts
const ORDER_PREFIX = 'GUTE-';
const ORDER_START  = 1000;   // first order = GUTE-1001
/* ══════════════════════════════════════════════════════════ */

const ORDERS_SHEET = 'Orders';
const ORDER_COLUMNS = [
  'Order #', 'Created', 'Status', 'Pay by', 'Paid at', 'Deliver by',
  'Name', 'Email', 'Phone', 'Address', 'County', 'Zip',
  'Items', 'Packs', 'Total ($)', 'Notes', 'Week',
];
const STATUSES = ['Unpaid', 'Paid', 'Delivered', 'Released', 'Cancelled'];
const COL = Object.fromEntries(ORDER_COLUMNS.map((c, i) => [c, i + 1])); // 1-based

const WAITLIST_SHEET = 'Waitlist';
// Column order is fixed — rows are appended positionally. Dec 2026: the
// waitlist form was cut to name / email / zip + one optional "What would
// you try?" question (sent as `flavors`). Columns marked (legacy) stay so
// older rows keep lining up; new rows leave them blank.
const COLUMNS = [
  'Timestamp',
  'First Name',
  'Email',
  'Zip Code',
  'Chocolate Variety (legacy)',
  'Product / Flavor Interest',
  'Merch Interest (legacy)',
  'Pre-Order Intent (legacy)',
  'How They Found Us',
  'Kit Sync',
];

/* ───────────────────────── Router ───────────────────────── */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.action === 'order') return json(handleOrder(data));
    return json(handleWaitlist(data));
  } catch (err) {
    return json({ status: 'error', message: err.message });
  }
}

function doGet() {
  return ContentService.createTextOutput('GÜTE endpoint is live.').setMimeType(ContentService.MimeType.TEXT);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* ───────────────────────── Orders ───────────────────────── */
function handleOrder(d) {
  // 1) Validate input
  const name = clean(d.name), email = clean(d.email), phone = clean(d.phone);
  const address = clean(d.address), county = clean(d.county), zip = clean(d.zip), notes = clean(d.notes, 500);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone || !address) {
    return { status: 'invalid', message: 'Please fill in name, email, phone and address.' };
  }
  if (!/^0[78]\d{3}$/.test(zip) || COUNTIES.indexOf(county) === -1) {
    return { status: 'out_of_area', message: 'We only deliver to ' + COUNTIES.join(', ') + ' counties in NJ for now.' };
  }

  // 2) Price it server-side
  const picks = boxPicksText(d);
  if (picks === null) return { status: 'invalid', message: 'Please pick ' + BOX_SIZE + ' bars for your box, in pairs.' };
  const lines = [];
  let total = 0, packs = 0;
  Object.keys(ITEMS).forEach(function (sku) {
    const q = Math.floor(Number((d.items || {})[sku]) || 0);
    if (q > 0) {
      const qty = Math.min(q, MAX_QTY);
      const picked = sku === 'box' && picks;
      lines.push({ name: picked ? BOX_PICK_NAME : ITEMS[sku].name, qty: qty, amount: qty * ITEMS[sku].price,
                   detail: picked ? (qty > 1 ? 'Each box: ' : '') + picks : '' });
      total += qty * ITEMS[sku].price;
      packs += qty * ITEMS[sku].packs;
    }
  });
  if (!lines.length) return { status: 'invalid', message: 'Add at least one item.' };

  // 3) Cap check + order number (locked so two orders can't collide)
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let orderId, row;
  const now = new Date();
  const week = Utilities.formatDate(now, TZ, "YYYY-'W'ww");
  const payBy = new Date(now.getTime() + HOLD_HOURS * 3600 * 1000);
  try {
    const sheet = getOrdersSheet();
    if (packsThisWeek(sheet, week) + packs > WEEKLY_CAP) {
      return { status: 'cap_full', message: "This week's batch is full. Join the list and we'll tell you when the next one opens." };
    }
    const props = PropertiesService.getScriptProperties();
    const seq = Number(props.getProperty('ORDER_SEQ') || ORDER_START) + 1;
    props.setProperty('ORDER_SEQ', String(seq));
    orderId = ORDER_PREFIX + seq;

    const itemsText = lines.map(function (l) { return l.name + ' × ' + l.qty + (l.detail ? '\n  ' + l.detail : ''); }).join('\n');
    row = [orderId, now, 'Unpaid', payBy, '', '', name, email, phone, address, county, zip,
           itemsText, packs, total, notes, week];
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }

  // 4) Emails (outside the lock)
  const order = { orderId: orderId, name: name, email: email, phone: phone, address: address,
                  county: county, lines: lines, total: total, payBy: payBy, notes: notes };
  try { sendOrderConfirmation(order); } catch (err) { console.error('confirm email', err); }
  try { sendTeamAlert(order); } catch (err) { console.error('team alert', err); }

  return {
    status: 'ok',
    orderId: orderId,
    total: total,
    payBy: fmt(payBy),
    venmoUrl: venmoUrl(total, orderId),
    zelle: ZELLE,
    venmo: VENMO,
  };
}

/* Flavor picks as text ("2 Original, 4 Blueberry, …"). '' = no box or no picks
   sent; null = picks that don't add up, so the order is refused. */
function boxPicksText(d) {
  if (!(Number((d.items || {}).box) >= 1) || d.boxPicks == null) return '';
  const p = d.boxPicks;
  if (typeof p !== 'object' || Object.keys(p).some(function (k) { return !Object.prototype.hasOwnProperty.call(BOX_FLAVORS, k); })) return null;
  const ids = Object.keys(BOX_FLAVORS).filter(function (k) { return p[k]; });
  const ok = ids.every(function (k) { return typeof p[k] === 'number' && p[k] > 0 && p[k] % 2 === 0; });
  const sum = ids.reduce(function (s, k) { return s + p[k]; }, 0);
  if (!ok || sum !== BOX_SIZE) return null;
  return ids.map(function (k) { return p[k] + ' ' + BOX_FLAVORS[k]; }).join(', ');
}

function packsThisWeek(sheet, week) {
  const n = sheet.getLastRow() - 1;
  if (n < 1) return 0;
  const vals = sheet.getRange(2, 1, n, ORDER_COLUMNS.length).getValues();
  return vals.reduce(function (sum, r) {
    const status = r[COL['Status'] - 1];
    if (r[COL['Week'] - 1] === week && (status === 'Unpaid' || status === 'Paid' || status === 'Delivered')) {
      return sum + Number(r[COL['Packs'] - 1] || 0);
    }
    return sum;
  }, 0);
}

/* Runs when you edit the Orders tab (installable trigger). Status → Paid
   stamps "Paid at" + "Deliver by" and emails the customer. */
function onOrdersEdit(e) {
  const sh = e.range.getSheet();
  if (sh.getName() !== ORDERS_SHEET || e.range.getColumn() !== COL['Status'] || e.range.getRow() < 2) return;
  if (String(e.value) !== 'Paid') return;
  const r = e.range.getRow();
  const paidAt = new Date();
  const deliverBy = new Date(paidAt.getTime() + DELIVER_DAYS * 86400 * 1000);
  sh.getRange(r, COL['Paid at']).setValue(paidAt);
  sh.getRange(r, COL['Deliver by']).setValue(deliverBy);
  const v = sh.getRange(r, 1, 1, ORDER_COLUMNS.length).getValues()[0];
  sendPaidEmail({
    orderId: v[COL['Order #'] - 1], name: v[COL['Name'] - 1], email: v[COL['Email'] - 1],
    phone: v[COL['Phone'] - 1], address: v[COL['Address'] - 1], deliverBy: deliverBy,
  });
}

/* Hourly: release orders still unpaid after the hold window. */
function releaseUnpaid() {
  const sh = getOrdersSheet();
  const n = sh.getLastRow() - 1;
  if (n < 1) return;
  const vals = sh.getRange(2, 1, n, ORDER_COLUMNS.length).getValues();
  const now = new Date();
  vals.forEach(function (v, i) {
    const payBy = v[COL['Pay by'] - 1];
    if (v[COL['Status'] - 1] === 'Unpaid' && payBy instanceof Date && now > payBy) {
      sh.getRange(i + 2, COL['Status']).setValue('Released');
      try {
        sendReleasedEmail({ orderId: v[COL['Order #'] - 1], name: v[COL['Name'] - 1], email: v[COL['Email'] - 1] });
      } catch (err) { console.error('released email', err); }
    }
  });
}

/* Run ONCE from the editor: sets up the edit + hourly triggers. */
function installTriggers() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    const f = t.getHandlerFunction();
    if (f === 'onOrdersEdit' || f === 'releaseUnpaid') ScriptApp.deleteTrigger(t);
  });
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  ScriptApp.newTrigger('onOrdersEdit').forSpreadsheet(ss).onEdit().create();
  ScriptApp.newTrigger('releaseUnpaid').timeBased().everyHours(1).create();
  getOrdersSheet();
  MailApp.getRemainingDailyQuota(); // forces the Gmail-send permission prompt now
  Logger.log('Triggers installed. Orders tab ready.');
}

/* Run from the editor to test the whole order path with your own email. */
function testOrder() {
  const res = handleOrder({
    name: 'Test Order', email: Session.getActiveUser().getEmail() || REPLY_TO, phone: '000-000-0000',
    address: '1 Test St', county: COUNTIES[0], zip: '07042', notes: 'TEST — delete this row',
    items: { crunch: 1, cookie: 1 },
  });
  Logger.log(JSON.stringify(res));
}

function getOrdersSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sh = ss.getSheetByName(ORDERS_SHEET);
  if (!sh) {
    sh = ss.insertSheet(ORDERS_SHEET);
    sh.appendRow(ORDER_COLUMNS);
    const head = sh.getRange(1, 1, 1, ORDER_COLUMNS.length);
    head.setFontWeight('bold').setBackground('#2C1208').setFontColor('#F0E6D0');
    sh.setFrozenRows(1);
    const rule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build();
    sh.getRange(2, COL['Status'], 1000, 1).setDataValidation(rule);
    ['Created', 'Pay by', 'Paid at', 'Deliver by'].forEach(function (c) {
      sh.getRange(2, COL[c], 1000, 1).setNumberFormat('ddd mmm d, h:mm am/pm');
    });
    sh.setColumnWidth(COL['Items'], 260);
    sh.setColumnWidth(COL['Address'], 220);
  }
  return sh;
}

/* ───────────────────────── Emails ───────────────────────── */
function venmoUrl(total, orderId) {
  return 'https://venmo.com/' + VENMO + '?txn=pay&amount=' + total.toFixed(2) + '&note=' + encodeURIComponent(orderId);
}

function fmt(d) { return Utilities.formatDate(d, TZ, "EEE MMM d, h:mm a"); }
function fmtDay(d) { return Utilities.formatDate(d, TZ, "EEEE, MMM d"); }

function shell(inner) {
  return '<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#222;max-width:560px">' +
    '<div style="font-family:Courier New,monospace;font-weight:bold;letter-spacing:6px;font-size:20px;color:#B02020;margin-bottom:16px">G<span style="color:#C26090">Ü</span>TE</div>' +
    inner +
    '<p style="color:#888;font-size:12px;margin-top:24px">Hand-made in New Jersey under an NJ Cottage Food Operator permit. Questions? Just reply to this email.</p></div>';
}

function sendOrderConfirmation(o) {
  const rows = o.lines.map(function (l) {
    return '<tr><td style="padding:6px 0;border-bottom:1px solid #eee">' + esc(l.name) + ' × ' + l.qty +
           (l.detail ? '<br><span style="color:#666;font-size:13px">' + esc(l.detail) + '</span>' : '') +
           '</td><td style="padding:6px 0;border-bottom:1px solid #eee;text-align:right">$' + l.amount + '</td></tr>';
  }).join('');
  const html = shell(
    '<p>Hi ' + esc(firstName(o.name)) + ',</p><p>Thanks for ordering. Here\'s your order:</p>' +
    '<table style="width:100%;border-collapse:collapse">' + rows +
    '<tr><td style="padding:10px 0 0;font-weight:bold">Total</td><td style="padding:10px 0 0;text-align:right;font-weight:bold">$' + o.total + '</td></tr></table>' +
    '<div style="background:#FAF5EC;border:1px solid #E8DCC4;border-radius:8px;padding:14px;margin:16px 0">' +
      '<b style="color:#B02020">Order number: ' + o.orderId + '</b><br>' +
      'Please pay by <b>' + fmt(o.payBy) + '</b> and put <b>' + o.orderId + '</b> in the payment note.<br><br>' +
      '<a href="' + venmoUrl(o.total, o.orderId) + '" style="display:inline-block;background:#3D95CE;color:#fff;text-decoration:none;padding:10px 16px;border-radius:6px;font-weight:bold">Pay $' + o.total + ' with Venmo @' + VENMO + '</a><br><br>' +
      'Or Zelle to ' + ZELLE + ' (memo: ' + o.orderId + ')' +
    '</div>' +
    '<p><b>Delivery:</b> once your payment lands, we hand-deliver to ' + esc(o.address) + ' within 2 weeks. We\'ll text ' + esc(o.phone) + ' to set a time.</p>' +
    '<p>Unpaid orders are released after ' + HOLD_HOURS + ' hours.</p><p>Benson &amp; Li, GÜTE</p>'
  );
  MailApp.sendEmail({
    to: o.email, replyTo: REPLY_TO, name: 'GÜTE',
    subject: 'Your GÜTE order ' + o.orderId + ' · pay within ' + HOLD_HOURS + 'h',
    htmlBody: html,
  });
}

function sendTeamAlert(o) {
  const body = 'New order ' + o.orderId + '\n\n' +
    o.lines.map(function (l) { return '- ' + l.name + ' × ' + l.qty + '  $' + l.amount + (l.detail ? '\n    ' + l.detail : ''); }).join('\n') +
    '\nTotal: $' + o.total + '\n\n' + o.name + '\n' + o.email + '\n' + o.phone + '\n' + o.address + ' (' + o.county + ')\n' +
    (o.notes ? '\nNotes: ' + o.notes + '\n' : '') + '\nPay by: ' + fmt(o.payBy) +
    '\n\nMark it Paid in the Orders tab when Venmo/Zelle arrives.';
  MailApp.sendEmail({ to: NOTIFY_TO, subject: 'New GÜTE order ' + o.orderId + ' · $' + o.total, body: body });
}

function sendPaidEmail(o) {
  MailApp.sendEmail({
    to: o.email, replyTo: REPLY_TO, name: 'GÜTE',
    subject: 'Payment received · ' + o.orderId,
    htmlBody: shell('<p>Hi ' + esc(firstName(o.name)) + ',</p><p>We got your payment for <b>' + o.orderId + '</b>. Thank you.</p>' +
      '<p>Your order will be hand-delivered to ' + esc(o.address) + ' by <b>' + fmtDay(o.deliverBy) + '</b>. We\'ll text ' + esc(o.phone) + ' to set a time.</p><p>Benson &amp; Li, GÜTE</p>'),
  });
}

function sendReleasedEmail(o) {
  MailApp.sendEmail({
    to: o.email, replyTo: REPLY_TO, name: 'GÜTE',
    subject: 'Order ' + o.orderId + ' released',
    htmlBody: shell('<p>Hi ' + esc(firstName(o.name)) + ',</p><p>We didn\'t receive payment for <b>' + o.orderId + '</b> within ' + HOLD_HOURS + ' hours, so we\'ve released it. ' +
      'If you still want it, reply to this email or place a new order on our site.</p><p>Benson &amp; Li, GÜTE</p>'),
  });
}

function clean(v, max) { return String(v == null ? '' : v).trim().slice(0, max || 200); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function firstName(n) { return String(n).split(' ')[0]; }

/* ───────────────────────── Waitlist ───────────────────────── */
function handleWaitlist(data) {
  const sheet = getOrCreateSheet();
  const kitResult = syncToKit(data);
  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.firstName || '',
    data.email || '',
    data.zip || '',
    data.variant || '',
    data.flavors || '',
    data.merch || '',
    data.preorder || '',
    data.source || '',
    kitResult,
  ]);
  return { status: 'ok', kit: kitResult };
}

/**
 * Adds/updates the subscriber in Kit by subscribing them to the website Form.
 * Needs Script Properties KIT_API_KEY + KIT_FORM_ID (see KIT_SETUP.md).
 */
function syncToKit(data) {
  const props = PropertiesService.getScriptProperties();
  const apiKey = props.getProperty('KIT_API_KEY');
  const formId = props.getProperty('KIT_FORM_ID');
  if (!apiKey || !formId) return 'skipped (no Kit config)';
  if (!data.email) return 'skipped (no email)';

  const res = UrlFetchApp.fetch('https://api.kit.com/v4/forms/' + formId + '/subscribers', {
    method: 'post',
    contentType: 'application/json',
    headers: { 'X-Kit-Api-Key': apiKey, 'Accept': 'application/json' },
    payload: JSON.stringify({
      email_address: data.email,
      first_name: data.firstName || '',
      fields: { source: data.source || '', variant: data.variant || '', flavors: data.flavors || '', zip: data.zip || '' },
    }),
    muteHttpExceptions: true,
  });
  const code = res.getResponseCode();
  return code >= 200 && code < 300 ? 'ok' : 'error ' + code + ': ' + res.getContentText().slice(0, 120);
}

function testKit() {
  Logger.log('Kit sync result: ' + syncToKit({ email: 'test+gute@example.com', firstName: 'Test', source: 'Manual Test' }));
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(WAITLIST_SHEET);
  if (!sheet) {
    sheet = ss.insertSheet(WAITLIST_SHEET);
    sheet.appendRow(COLUMNS);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold').setBackground('#2C1208').setFontColor('#F0E6D0');
    sheet.setFrozenRows(1);
  } else if (sheet.getLastColumn() < COLUMNS.length) {
    sheet.getRange(1, COLUMNS.length).setValue(COLUMNS[COLUMNS.length - 1])
      .setFontWeight('bold').setBackground('#2C1208').setFontColor('#F0E6D0');
  }
  return sheet;
}

// Owners' Table dinner seat requests (owners-table.html). Invitation-only page, unlinked + noindex.
// Writes one row to the leads sheet (source 'dinner-2027-01-27') and emails the team the request so
// RJ's team can confirm each seat personally. Deliberately NOT wired to: T25 RJ email series
// (_t25.kindOf returns null for 'dinner*'), Sanger's contact auto-reply, or Levitate.
const { google } = require('googleapis');
const { isSpam } = require('./_spam-filter');
const { leadRow, RANGE } = require('./_lead-row');

const SHEET_ID = process.env.DWM_BOOK_SHEET_ID;
const SA_KEY = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY || '{}');
const RESEND_KEY = process.env.RESEND_API_KEY;
const TEAM = ['rj@decidedlywealth.com', 'wyatt@decidedlywealth.com', 'dori@decidedlywealth.com', 'matt@stormbreakerdigital.com'];
const EVENT = 'dinner-2027-01-27';

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clip = (s, n = 500) => String(s == null ? '' : s).trim().slice(0, n);

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const b = req.body || {};
  const email = clip(b.email, 200).toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !clip(b.firstName) || !clip(b.company)) {
    return res.status(400).json({ error: 'Name, company and email are required' });
  }
  const spam = isSpam(b);
  if (spam.blocked) { console.log(`Dinner spam blocked (${spam.reason}): ${email}`); return res.status(200).json({ ok: true }); }

  const f = {
    firstName: clip(b.firstName, 80), lastName: clip(b.lastName, 80), email, phone: clip(b.phone, 40),
    company: clip(b.company, 160), role: clip(b.role, 80), industry: clip(b.industry, 120),
    employees: clip(b.employees, 40), question: clip(b.question, 600), referral: clip(b.referral, 160)
  };
  const name = [f.firstName, f.lastName].filter(Boolean).join(' ');
  const summary = [
    `Company: ${f.company}`, f.role && `Role: ${f.role}`, f.industry && `Industry: ${f.industry}`,
    f.employees && `Employees: ${f.employees}`, f.referral && `Invited by / heard from: ${f.referral}`,
    f.question && `Question for the table: ${f.question}`
  ].filter(Boolean).join('\n');

  try {
    const auth = new google.auth.JWT(SA_KEY.client_email, null, SA_KEY.private_key, ['https://www.googleapis.com/auth/spreadsheets']);
    const sheets = google.sheets({ version: 'v4', auth });
    await sheets.spreadsheets.values.append({
      spreadsheetId: SHEET_ID, range: RANGE, valueInputOption: 'RAW',
      requestBody: { values: [leadRow({ ...b, ...f, source: EVENT, interest: 'Owners Table Jan 27', message: summary })] }
    });
  } catch (err) { console.error('Dinner sheet append error:', err.message); }

  if (RESEND_KEY) {
    const rows = [['Name', name], ['Company', f.company], ['Role', f.role], ['Industry', f.industry], ['Employees', f.employees],
      ['Email', f.email], ['Phone', f.phone], ['Invited by', f.referral], ['Question for the table', f.question]].filter(([, v]) => v);
    const html = `<div style="font-family:Helvetica,Arial,sans-serif;max-width:560px;color:#1a2744">
<h2 style="margin:0 0 4px">Owners' Table seat request</h2>
<p style="color:#666;margin:0 0 16px">Wednesday, January 27 dinner. Confirm or decline personally.</p>
<table style="width:100%;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:600;width:150px;vertical-align:top">${esc(k)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#333">${esc(v)}</td></tr>`).join('')}</table>
<p style="color:#999;font-size:12px;margin-top:16px">Logged on the leads sheet (source ${EVENT}). Reply goes to ${esc(f.email)}.</p></div>`;
    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST', headers: { Authorization: `Bearer ${RESEND_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: 'Decidedly Wealth <matt@stormbreakerdigital.com>', to: TEAM, reply_to: f.email,
          subject: `Owners' Table request: ${name}, ${f.company}`, html })
      });
    } catch (err) { console.error('Dinner notify error:', err.message); }
  }
  return res.status(200).json({ ok: true });
};

const { google } = require('googleapis');

const SHEET_ID = process.env.DWM_BOOK_SHEET_ID;
const SA_KEY = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY || '{}');
const RESEND_KEY = process.env.RESEND_API_KEY;
const LEVITATE_KEY = process.env.LEVITATE_API_KEY;

const TEAM = [
  'rj@decidedlywealth.com',
  'sanger@decidedlywealth.com',
  'wyatt@decidedlywealth.com'
];

// Industry calculators: page key -> Levitate tag and label for the alert subject.
// Unknown or missing keys fall back to the generic calculator.
const INDUSTRY_TAGS = {
  hvac: 'HVAC',
  dental: 'Dental'
};

const { isSpam } = require('./_spam-filter');
const { leadRow, RANGE } = require('./_lead-row');
const T25 = require('./_t25');

const usd = (n) => '$' + Math.round(Number(n) || 0).toLocaleString('en-US');
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

async function notifyTeam(firstName, lastName, email, phone, answers, r, industryTag, tags) {
  if (!RESEND_KEY) return;
  const row = (k, v) => `<tr><td style="padding:7px 12px;border-bottom:1px solid #eee;font-weight:600;color:#1a2744;width:220px">${k}</td><td style="padding:7px 12px;border-bottom:1px solid #eee;color:#333">${v}</td></tr>`;
  // Industry pages send [question, answer] pairs; older clients sent { id: answer }
  const pairs = Array.isArray(answers) ? answers : Object.entries(answers || {});
  const qa = pairs.map((p) => row(esc(p && p[0]), esc(p && p[1]))).join('');
  const label = industryTag ? industryTag + ' Exit Calculator' : 'Exit Calculator';
  const html = `
    <div style="font-family:sans-serif;max-width:600px">
      <h2 style="color:#1a2744;margin-bottom:4px">${label} Lead</h2>
      <p style="color:#666;margin-top:0">${esc([firstName, lastName].filter(Boolean).join(' '))} (${esc(email)}) finished the ${industryTag ? esc(industryTag) + ' ' : ''}exit planning calculator.</p>
      <table style="width:100%;border-collapse:collapse">
        ${row('Phone', phone ? esc(phone) : 'Not given')}
        ${row('Industry', esc(r.industry))}
        ${row('Revenue', usd(r.revenue))}
        ${row('Profit (before owner pay, ITDA)', usd(r.profit))}
        ${r.timeline ? row('Exit timeline', esc(r.timeline) + ' years') : ''}
        ${row('Readiness score', esc(r.score) + ' / 100')}
        ${row('Estimated value range', usd(r.vLo) + ' to ' + usd(r.vHi) + ' (' + Number(r.mid || 0).toFixed(1) + 'x)')}
        ${r.need != null ? row('Debt at sale', usd(r.debt)) : ''}
        ${r.need != null ? row('Needs after taxes', usd(r.need)) : ''}
        ${r.need != null ? row('Estimated net after tax + debt', usd(r.net)) : ''}
        ${r.need != null ? row('Wealth gap', r.gap > 0 ? usd(r.gap) + ' short' : 'None (clears goal)') : ''}
      </table>
      <h3 style="color:#1a2744;margin:18px 0 6px;font-size:15px">Readiness answers</h3>
      <table style="width:100%;border-collapse:collapse">${qa}</table>
      <p style="color:#666;font-size:13px;margin-top:16px">Contact created in Levitate tagged: ${esc(tags.join(', '))}.</p>
    </div>`;
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${RESEND_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Decidedly Wealth <matt@stormbreakerdigital.com>',
      to: TEAM,
      reply_to: email,
      subject: `${label} Lead: ${[firstName, lastName].filter(Boolean).join(' ') || email} (score ${r.score}, ${usd(r.vLo)} to ${usd(r.vHi)})`,
      html
    })
  });
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { firstName, lastName, email, phone, answers, result, industry } = req.body || {};
  const industryTag = Object.prototype.hasOwnProperty.call(INDUSTRY_TAGS, industry) ? INDUSTRY_TAGS[industry] : '';
  const tags = ['Website Lead', 'Exit Calculator'].concat(industryTag ? [industryTag] : []);
  if (!email || !result) {
    return res.status(400).json({ error: 'Email and result required' });
  }

  const spam = isSpam(req.body);
  if (spam.blocked) {
    console.log(`Spam blocked (${spam.reason}): ${email}`);
    return res.status(200).json({ ok: true });
  }

  try {
    if (LEVITATE_KEY) {
      const levRes = await fetch('https://api.levitate.ai/public/v1/Contacts', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${LEVITATE_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName || '',
          lastName: lastName || '',
          emailAddresses: [{ label: 'Primary', value: email }],
          ...(phone ? { phoneNumbers: [{ label: 'Primary', value: phone }] } : {}),
          tags,
          visibility: 'shared'
        })
      });
      console.log(`Levitate: ${levRes.status} for ${email}`);
    }
  } catch (err) {
    console.error('Levitate error:', err.message);
  }

  // Every lead gets a row in the leads sheet, so the follow-up job sees it.
  // Layout in _lead-row.js (source in E, phone in P); book-drip only mails books-page/blog-popup rows.
  try {
    if (SHEET_ID && SA_KEY.client_email) {
      const auth = new google.auth.JWT(SA_KEY.client_email, null, SA_KEY.private_key, ['https://www.googleapis.com/auth/spreadsheets']);
      const sheets = google.sheets({ version: 'v4', auth });
      // T25 B1 (RJ's first email) goes out now, quoting the range the calculator showed. See _t25.js.
      const lo = Number(result.vLo), hi = Number(result.vHi);
      const calcRange = lo > 0 && hi >= lo ? `${usd(lo)} to ${usd(hi)}` : '';
      const t25w = await T25.sendFirst({ sheets, kind: 'calculator', email, first: firstName, range: calcRange });
      await sheets.spreadsheets.values.append({
        spreadsheetId: SHEET_ID,
        range: RANGE,
        valueInputOption: 'USER_ENTERED',
        requestBody: { values: [leadRow({ ...req.body, lastName: lastName || '', source: 'exit-calculator' + (industryTag ? '-' + industry : '') }, { t25_w: t25w, calc_range: calcRange })] }
      });
    }
  } catch (err) {
    console.error('Sheet append error:', err.message);
  }

  try {
    await notifyTeam(firstName, lastName, email, phone, answers, result, industryTag, tags);
  } catch (err) {
    console.error('Notification error:', err.message);
  }

  return res.status(200).json({ ok: true, lead: true });
};

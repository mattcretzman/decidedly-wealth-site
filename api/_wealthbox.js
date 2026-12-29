// Wealthbox CRM: create a website lead as a Contact with contact type "Lead" (RJ, Dec 29 2026).
// Token = WEALTHBOX_TOKEN (RJ's API token). If the email is already in Wealthbox, no duplicate:
// the lead details go on that contact as a note instead.
const BASE = 'https://api.crmworkspace.com/v1';

async function wb(path, token, opts = {}) {
  const r = await fetch(BASE + path, {
    signal: AbortSignal.timeout(4000), // never hang the lead endpoint
    ...opts,
    headers: { ACCESS_TOKEN: token, 'Content-Type': 'application/json', ...(opts.headers || {}) }
  });
  const text = await r.text();
  let body = null;
  try { body = JSON.parse(text); } catch (e) { body = text; }
  return { status: r.status, ok: r.ok, body };
}

// lead: { firstName, lastName, email, phone, tags: [], details: 'plain text' }
async function createLead(lead, token = process.env.WEALTHBOX_TOKEN) {
  if (!token) return { skipped: 'no WEALTHBOX_TOKEN' };
  const email = String(lead.email || '').trim().toLowerCase();
  if (!email) return { skipped: 'no email' };

  const found = await wb('/contacts?email=' + encodeURIComponent(email), token);
  const existing = found.ok && found.body && Array.isArray(found.body.contacts)
    ? found.body.contacts.find((c) => (c.email_addresses || []).some((e) => String(e.address || '').toLowerCase() === email))
    : null;

  if (existing) {
    const note = await wb('/notes', token, {
      method: 'POST',
      body: JSON.stringify({ content: lead.details || 'New website lead.', linked_to: [{ id: existing.id, type: 'Contact' }] })
    });
    return { existing: existing.id, note: note.status };
  }

  const base = {
    type: 'Person',
    first_name: lead.firstName || '',
    last_name: lead.lastName || '',
    contact_type: 'Lead',
    contact_source: 'Other', // Wealthbox list has no 'Website'; tags carry 'Website Lead'
    email_addresses: [{ address: email, principal: true, kind: 'Work' }],
    ...(lead.phone ? { phone_numbers: [{ address: String(lead.phone), principal: true, kind: 'Mobile' }] } : {})
  };
  let res = await wb('/contacts', token, { method: 'POST', body: JSON.stringify({ ...base, tags: lead.tags || [] }) });
  // A rejected tag or source must never lose the lead: retry with the bare contact.
  if (!res.ok) {
    console.error('Wealthbox create rejected, retrying bare:', res.status, JSON.stringify(res.body).slice(0, 300));
    const { contact_source, ...bare } = base;
    res = await wb('/contacts', token, { method: 'POST', body: JSON.stringify(bare) });
  }
  const id = res.ok && res.body ? res.body.id : null;
  // Calculator details go on the new contact as a note (background_info is ignored on create).
  let note = null;
  if (id && lead.details) {
    note = (await wb('/notes', token, { method: 'POST', body: JSON.stringify({ content: lead.details, linked_to: [{ id, type: 'Contact' }] }) })).status;
  }
  return { created: id, status: res.status, note };
}

module.exports = { createLead, wb };

// Our own form and payment backend (Dec 2, Ryder: "do 1 and 2").
//
// 1) POST /api/form: the brief (About) and the order form (before checkout) come here instead of a free outside service.
//    Each one is emailed to Ryder (reply goes straight to the customer). If email is not set up yet (no RESEND_API_KEY),
//    it answers 503 and the page falls back to FormSubmit as before, so nothing is ever lost.
// 2) POST /api/whop-webhook: Whop calls this when someone pays. The signature is checked (WHOP_WEBHOOK_SECRET), then
//    Ryder gets a "PAID" email (with the buyer's email, to match their order form) and the customer gets a confirmation.
//
// Secrets (set with: whop apps secrets set --secret NAME=value):
//   RESEND_API_KEY        from resend.com (free plan is plenty)
//   WHOP_WEBHOOK_SECRET   from the webhook made in Whop (starts with whsec_)
//   MAIL_FROM             optional, default "Ziman Sites <hello@zimansites.com>" (the domain must be verified in Resend)

const OWNER = 'ryder@zimansites.com';
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const clip = (s, n) => String(s == null ? '' : s).trim().slice(0, n);
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

async function sendMail(env, { to, subject, rows, intro, replyTo }) {
  const html = `<div style="font:15px/1.5 -apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#111">${intro ? `<p>${intro}</p>` : ''}` +
    (rows ? `<table cellpadding="8" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="color:#667;vertical-align:top;white-space:nowrap"><b>${esc(k)}</b></td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`).join('')}</table>` : '') + '</div>';
  const text = (intro ? intro.replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '') + '\n\n' : '') + (rows ? rows.map(([k, v]) => `${k}: ${v}`).join('\n') : '');
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { authorization: 'Bearer ' + env.RESEND_API_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env.MAIL_FROM || 'Ziman Sites <hello@zimansites.com>', to: [to], subject, html, text, ...(replyTo ? { reply_to: replyTo } : {}) })
  });
  if (!r.ok) throw new Error('mail ' + r.status + ' ' + (await r.text()).slice(0, 200));
}

// ---------- 1) the forms ----------
export async function form(request, env) {
  if (request.method !== 'POST') return json({ ok: false, error: 'POST only' }, 405);
  if (!env.RESEND_API_KEY) return json({ ok: false, error: 'mail not set up' }, 503);   // the page falls back to FormSubmit
  let d; try { d = await request.json(); } catch (e) { return json({ ok: false, error: 'bad request' }, 400); }
  if (d._honey) return json({ ok: true });                                              // a bot filled the hidden field: pretend it worked
  const kind = d.kind === 'brief' ? 'brief' : 'order';
  const f = { name: clip(d.name, 120), email: clip(d.email, 200), business: clip(d.business, 160), domain: clip(d.domain, 160),
    industry: clip(d.industry, 120), package: clip(d.package, 120), details: clip(d.details || d.message, 5000) };
  if (!f.name || !EMAIL.test(f.email) || !f.details) return json({ ok: false, error: 'name, a valid email and details are required' }, 400);
  const rows = kind === 'order'
    ? [['Package', f.package || '-'], ['Name', f.name], ['Email', f.email], ['Business', f.business || '-'], ['Domain', f.domain || 'Not sure yet'], ['What they need', f.details]]
    : [['Name', f.name], ['Email', f.email], ['Business', f.business || '-'], ['Industry', f.industry || '-'], ['Domain', f.domain || '-'], ['Brief', f.details]];
  const subject = kind === 'order' ? `New order: ${f.package || 'package'} - ${f.business || f.name}` : `Website brief: ${f.business || f.name}`;
  const intro = kind === 'order' ? 'Someone filled in the order form and is going to the Whop checkout now. You get a separate PAID email when the payment goes through.' : 'A new brief from the website.';
  try { await sendMail(env, { to: OWNER, subject, rows, intro, replyTo: f.email }); }
  catch (e) { console.error(e.message); return json({ ok: false, error: 'mail failed' }, 502); }     // the page falls back to FormSubmit
  return json({ ok: true });
}

// ---------- 2) Whop payments ----------
// Whop signs webhooks the Standard Webhooks way: HMAC-SHA256 over "id.timestamp.body" with the base64 secret after "whsec_".
async function verify(request, body, secret) {
  const id = request.headers.get('webhook-id'), ts = request.headers.get('webhook-timestamp'), sig = request.headers.get('webhook-signature');
  if (!id || !ts || !sig || !secret) return false;
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false;                    // older than 5 minutes: refuse (replays)
  let raw; try { raw = Uint8Array.from(atob(secret.replace(/^whsec_/, '')), c => c.charCodeAt(0)); } catch (e) { raw = new TextEncoder().encode(secret); }
  const key = await crypto.subtle.importKey('raw', raw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${id}.${ts}.${body}`)));
  const want = btoa(String.fromCharCode(...mac));
  return sig.split(' ').some(s => { const v = s.split(',')[1] || ''; if (v.length !== want.length) return false; let x = 0; for (let i = 0; i < v.length; i++) x |= v.charCodeAt(i) ^ want.charCodeAt(i); return x === 0; });
}

const pick = (o, ...paths) => { for (const p of paths) { const v = p.split('.').reduce((a, k) => a && a[k], o); if (v != null && v !== '') return v; } return ''; };

export async function whopWebhook(request, env) {
  if (request.method !== 'POST') return json({ ok: false }, 405);
  const body = await request.text();
  if (!(await verify(request, body, env.WHOP_WEBHOOK_SECRET))) return json({ ok: false, error: 'bad signature' }, 401);
  let ev; try { ev = JSON.parse(body); } catch (e) { return json({ ok: false }, 400); }
  const type = ev.type || ev.action || '';
  if (type !== 'payment.succeeded') return json({ ok: true, ignored: type });
  const p = ev.data || {};
  const email = pick(p, 'user.email', 'member.email', 'billing_address.email', 'email');
  const name = pick(p, 'user.name', 'member.name', 'billing_address.name', 'user.username') || 'there';
  const product = pick(p, 'product.title', 'product.name', 'plan.title', 'plan.name') || 'your website package';
  const total = pick(p, 'total', 'final_amount', 'subtotal', 'amount_after_fees');
  const cur = String(pick(p, 'currency') || 'usd').toUpperCase();
  const amount = total !== '' ? `${Number(total).toFixed(2)} ${cur}` : '-';
  if (!env.RESEND_API_KEY) { console.log('PAID (mail not set up):', email, product, amount); return json({ ok: true }); }
  try {
    await sendMail(env, { to: OWNER, subject: `PAID: ${product} - ${email || name}`, replyTo: EMAIL.test(email) ? email : undefined,
      intro: 'A payment just went through on Whop. Their order form email has the same email address.',
      rows: [['Package', product], ['Amount', amount], ['Buyer', name], ['Email', email || '-'], ['Payment', pick(p, 'id') || '-']] });
    if (EMAIL.test(email)) await sendMail(env, { to: email, replyTo: OWNER, subject: `We got your order: ${product}`,
      intro: `Hi ${esc(String(name).split(' ')[0])},<br><br>Thanks for ordering <b>${esc(product)}</b> from Ziman Sites. Your payment went through.<br><br>` +
        `<b>What happens next:</b><br>1. We email you to confirm your project details (and quote your domain before buying it).<br>` +
        `2. We design and build your site by hand, and send you a preview.<br>3. You get three rounds of changes, then your site goes live.<br><br>` +
        `Questions? Just reply to this email.<br><br>Ryder Ziman<br>Ziman Sites · zimansites.com` });
  } catch (e) { console.error(e.message); return json({ ok: false }, 500); }   // Whop retries a failed delivery
  return json({ ok: true });
}

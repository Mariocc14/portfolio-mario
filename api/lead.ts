// Leads → Brevo. Two sources:
//  - the /resources download modal → BREVO_LIST_ID;
//  - the free audit request on /audit/<niche> (kind: "audit") → BREVO_AUDIT_LIST_ID, or
//    BREVO_LIST_ID when that is not set.
// Runs on the server so the Brevo API key never reaches the browser.
// An audit request also sends Mario an email (AUDIT_NOTIFY_TO), from a sender on a domain
// authenticated in Brevo (AUDIT_NOTIFY_FROM), with the requester as reply-to.

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const clip = (v: unknown, n = 200) => (typeof v === "string" ? v.trim().slice(0, n) : "");

type Lead = {
  email: string;
  name: string;
  role: string;
  resource: string;
  /** Only for an audit request: what the notification email shows. */
  audit?: { niche: string; tools: string[]; website: string };
};

/** The fields the existing Brevo attributes hold, so no new attribute has to be created. */
function fromBody(body: Record<string, unknown> | null): Lead {
  const email = clip(body?.email, 254).toLowerCase();
  const name = clip(body?.name, 120);

  if (body?.kind === "audit") {
    const niche = clip(body.niche, 40);
    const tools = Array.isArray(body.tools) ? body.tools.map((t) => clip(t, 40)).filter(Boolean).slice(0, 10) : [];
    const website = clip(body.website, 200);
    return {
      email,
      name,
      audit: { niche, tools, website },
      role: `Audit request · ${niche}${tools.length ? ` · ${tools.join(", ")}` : ""}`,
      resource: website ? `Audit · ${website}` : "Audit",
    };
  }

  const roleKind = clip(body?.roleKind, 40);
  const roleValue = clip(body?.roleValue, 80);
  return {
    email,
    name,
    role: roleKind === "business_owner" ? `Business owner · ${roleValue}` : roleKind === "employee" ? `Employee · ${roleValue}` : roleValue,
    resource: clip(body?.resourceTitle, 200) || clip(body?.resourceSlug, 120),
  };
}

export async function POST(req: Request): Promise<Response> {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const lead = fromBody(body);
  const { email, name, role, resource, audit } = lead;
  if (!EMAIL.test(email) || !name) return Response.json({ ok: false, error: "Invalid name or email" }, { status: 400 });
  if (audit && !resource.startsWith("Audit · ")) return Response.json({ ok: false, error: "Add your website" }, { status: 400 });

  const key = process.env.BREVO_API_KEY;
  const listId = Number((audit && process.env.BREVO_AUDIT_LIST_ID) || process.env.BREVO_LIST_ID);
  if (!key || !listId) return Response.json({ ok: false, error: "Lead capture not configured" }, { status: 503 });

  // updateEnabled: if the contact already exists it is added to the list and these fields are updated.
  const r = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: { "api-key": key, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ email, listIds: [listId], updateEnabled: true, attributes: { NOMBRE: name, ROL: role, RECURSO: resource } }),
  });
  const err = r.status === 201 || r.status === 204 ? {} : ((await r.json().catch(() => ({}))) as { code?: string });
  if (r.status === 201 || r.status === 204 || err.code === "duplicate_parameter") {
    if (audit) await notifyAudit(key, lead);
    return Response.json({ ok: true });
  }
  console.error("lead: brevo", r.status, err.code);
  return Response.json({ ok: false, error: "Could not save the request" }, { status: 502 });
}

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Tells Mario a request came in. A failure here is logged, never shown to the requester:
    their contact is already saved in Brevo. */
async function notifyAudit(key: string, lead: Lead): Promise<void> {
  if (!lead.audit) return;
  const to = process.env.AUDIT_NOTIFY_TO || "mariocalvocst@gmail.com";
  const from = process.env.AUDIT_NOTIFY_FROM || "hello@remite.app";
  const { niche, tools, website } = lead.audit;
  // "saas" came from /audit/saas; the Spanish offer sends its own path, "es/servicios".
  const page = niche.startsWith("es/") ? `/${niche}` : `/audit/${niche}`;
  const site = /^https?:\/\//i.test(website) ? website : `https://${website}`;
  const rows: [string, string][] = [
    ["Name", esc(lead.name)],
    ["Email", `<a href="mailto:${esc(lead.email)}">${esc(lead.email)}</a>`],
    ["Website", `<a href="${esc(site)}">${esc(website)}</a>`],
    ["Niche", esc(niche)],
    ["Tools", tools.length ? esc(tools.join(", ")) : "—"],
  ];
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#111">
<p style="margin:0 0 16px">New free audit request from <b>${esc(page)}</b>. Reply to this email to answer ${esc(lead.name)}.</p>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#777;padding-right:16px">${k}</td><td>${v}</td></tr>`)
    .join("")}</table></div>`;
  try {
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": key, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        sender: { name: "Portfolio · audit request", email: from },
        to: [{ email: to }],
        replyTo: { email: lead.email, name: lead.name },
        subject: `Audit request (${niche}): ${website || lead.name}`,
        htmlContent: html,
        tags: ["audit-request"],
      }),
    });
    if (!r.ok) console.error("lead: notify", r.status, await r.text().catch(() => ""));
  } catch (e) {
    console.error("lead: notify", e);
  }
}

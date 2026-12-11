// Leads → Brevo. Two sources:
//  - the /resources download modal → BREVO_LIST_ID;
//  - the free audit request on /audit/<niche> (kind: "audit") → BREVO_AUDIT_LIST_ID, or
//    BREVO_LIST_ID when that is not set.
// Runs on the server so the Brevo API key never reaches the browser.

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const clip = (v: unknown, n = 200) => (typeof v === "string" ? v.trim().slice(0, n) : "");

type Contact = { email: string; name: string; role: string; resource: string; listId: number };

/** The fields the existing Brevo attributes hold, so no new attribute has to be created. */
function fromBody(body: Record<string, unknown> | null): Omit<Contact, "listId"> & { audit: boolean } {
  const email = clip(body?.email, 254).toLowerCase();
  const name = clip(body?.name, 120);

  if (body?.kind === "audit") {
    const niche = clip(body.niche, 40);
    const tools = Array.isArray(body.tools) ? body.tools.map((t) => clip(t, 40)).filter(Boolean).slice(0, 10) : [];
    const website = clip(body.website, 200);
    return {
      email,
      name,
      audit: true,
      role: `Audit request · ${niche}${tools.length ? ` · ${tools.join(", ")}` : ""}`,
      resource: website ? `Audit · ${website}` : "Audit",
    };
  }

  const roleKind = clip(body?.roleKind, 40);
  const roleValue = clip(body?.roleValue, 80);
  return {
    email,
    name,
    audit: false,
    role: roleKind === "business_owner" ? `Business owner · ${roleValue}` : roleKind === "employee" ? `Employee · ${roleValue}` : roleValue,
    resource: clip(body?.resourceTitle, 200) || clip(body?.resourceSlug, 120),
  };
}

export async function POST(req: Request): Promise<Response> {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const { email, name, role, resource, audit } = fromBody(body);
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
  if (r.status === 201 || r.status === 204) return Response.json({ ok: true });
  const err = (await r.json().catch(() => ({}))) as { code?: string };
  if (err.code === "duplicate_parameter") return Response.json({ ok: true });
  console.error("lead: brevo", r.status, err.code);
  return Response.json({ ok: false, error: "Could not save the request" }, { status: 502 });
}

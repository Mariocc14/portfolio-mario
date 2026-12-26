// Lead submit handler — sends the lead to /api/lead, which adds it to a Brevo list.
// The Brevo API key lives only on the server (Vercel env: BREVO_API_KEY, BREVO_LIST_ID).

export type LeadRole =
  | { kind: "business_owner"; industry: string }
  | { kind: "employee"; area: string };

export type LeadPayload = {
  name: string;
  email: string;
  role: LeadRole;
  resourceSlug: string;
  resourceTitle: string;
};

export type SubmitResult = { ok: true } | { ok: false; error: string };

export async function submitLead(payload: LeadPayload): Promise<SubmitResult> {
  const roleValue = payload.role.kind === "business_owner" ? payload.role.industry : payload.role.area;
  try {
    const r = await fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        roleKind: payload.role.kind,
        roleValue,
        resourceSlug: payload.resourceSlug,
        resourceTitle: payload.resourceTitle,
      }),
    });
    const d = (await r.json().catch(() => null)) as SubmitResult | null;
    return d && d.ok ? { ok: true } : { ok: false, error: (d && !d.ok && d.error) || "Something went wrong. Try again." };
  } catch {
    return { ok: false, error: "Network error. Try again." };
  }
}

/* ============ Free audit request (/audit/<niche>) ============ */

export type AuditRequest = {
  niche: string;
  name: string;
  email: string;
  website: string;
  tools: string[];
};

export async function submitAudit(payload: AuditRequest): Promise<SubmitResult> {
  try {
    const r = await fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind: "audit", ...payload }),
    });
    const d = (await r.json().catch(() => null)) as SubmitResult | null;
    return d && d.ok ? { ok: true } : { ok: false, error: (d && !d.ok && d.error) || "Something went wrong. Try again." };
  } catch {
    return { ok: false, error: "Network error. Try again." };
  }
}

/* ============ Form options (UI uses these) ============ */

export const BUSINESS_OWNER_INDUSTRIES = [
  { value: "saas", label: "SaaS / Software", es: "SaaS / Software" },
  { value: "ecommerce", label: "eCommerce / DTC", es: "Ecommerce" },
  { value: "marketplace", label: "Marketplace", es: "Marketplace" },
  { value: "live-experiences", label: "Live experiences / Events", es: "Eventos y experiencias" },
  { value: "tourism", label: "Tourism / Hospitality", es: "Turismo y hostelería" },
  { value: "education", label: "Education", es: "Educación" },
  { value: "media", label: "Media / Content", es: "Medios y contenido" },
  { value: "other", label: "Other", es: "Otro" },
] as const;

export const EMPLOYEE_AREAS = [
  { value: "crm", label: "CRM", es: "CRM" },
  { value: "lifecycle", label: "Lifecycle / Email marketing", es: "Lifecycle / Email marketing" },
  { value: "marketing", label: "Marketing (general)", es: "Marketing (general)" },
  { value: "product", label: "Product", es: "Producto" },
  { value: "growth", label: "Growth", es: "Growth" },
  { value: "engineering", label: "Engineering", es: "Ingeniería" },
  { value: "founder", label: "Founder / C-level", es: "Fundador / Dirección" },
  { value: "other", label: "Other", es: "Otro" },
] as const;

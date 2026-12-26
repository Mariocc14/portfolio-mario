import { useEffect, useRef, useState } from "react";
import styles from "./LeadModal.module.css";
import {
  BUSINESS_OWNER_INDUSTRIES,
  EMPLOYEE_AREAS,
  submitLead,
  type LeadRole,
} from "./submitLead";
import type { Resource } from "./resources";
import { captureEvent } from "./posthog";
import { useLocale, useT } from "./i18n";

type Props = {
  resource: Resource;
  open: boolean;
  onClose: () => void;
};

type RoleKind = "business_owner" | "employee";

export default function LeadModal({ resource, open, onClose }: Props) {
  const locale = useLocale();
  const t = useT();
  const firstInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roleKind, setRoleKind] = useState<RoleKind | null>(null);
  const [roleValue, setRoleValue] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const downloadAnchorRef = useRef<HTMLAnchorElement>(null);

  // Reset form when modal opens for a new resource
  useEffect(() => {
    if (open) {
      setName("");
      setEmail("");
      setRoleKind(null);
      setRoleValue("");
      setStatus("idle");
      setErrorMsg("");
      // Focus the first input after the modal renders
      setTimeout(() => firstInputRef.current?.focus(), 80);
    }
  }, [open]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const canSubmit =
    name.trim().length >= 2 &&
    validEmail &&
    roleKind !== null &&
    roleValue.trim().length > 0 &&
    status !== "submitting";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || roleKind === null) return;

    setStatus("submitting");
    setErrorMsg("");
    captureEvent("lead_form_submitted", { resource_slug: resource.slug, role_kind: roleKind });

    const role: LeadRole =
      roleKind === "business_owner"
        ? { kind: "business_owner", industry: roleValue }
        : { kind: "employee", area: roleValue };

    const result = await submitLead({
      name: name.trim(),
      email: email.trim(),
      role,
      resourceSlug: resource.slug,
      resourceTitle: resource.title,
    });

    if (result.ok) {
      setStatus("success");
      captureEvent("lead_created", { resource_slug: resource.slug, role_kind: roleKind, role_value: roleValue });
      // Auto-start the download as soon as the lead lands. Wrapped in a
      // setTimeout so the success state renders first and the user sees
      // why their browser kicked into download mode.
      setTimeout(() => downloadAnchorRef.current?.click(), 250);
    } else {
      setStatus("error");
      captureEvent("lead_form_failed", { resource_slug: resource.slug });
      setErrorMsg(result.error);
    }
  };

  const options =
    roleKind === "business_owner"
      ? BUSINESS_OWNER_INDUSTRIES
      : roleKind === "employee"
        ? EMPLOYEE_AREAS
        : [];

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
    >
      <div className={styles.modal}>
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label={t("Close", "Cerrar")}
        >
          ×
        </button>

        {status === "success" ? (
          <div className={styles.success}>
            <span className={styles.successIcon}>✓</span>
            <h2 id="lead-modal-title" className={styles.title}>
              {t("Your download is ready.", "Tu descarga está lista.")}
            </h2>
            <p className={styles.body}>
              <strong>{resource.title}</strong>{" "}
              {t(
                "should be saving to your device now. If it doesn't, tap the button below.",
                "se está guardando en tu dispositivo. Si no empieza, pulsa el botón."
              )}
            </p>
            <a
              ref={downloadAnchorRef}
              href={resource.downloadHref}
              download={resource.downloadFilename}
              className={styles.submit}
              target={resource.format === "Notion" ? "_blank" : undefined}
              rel={resource.format === "Notion" ? "noopener noreferrer" : undefined}
              onClick={() => captureEvent("resource_downloaded", { resource_slug: resource.slug, format: resource.format })}
            >
              {resource.format === "Notion"
                ? t("Open in Notion ↗", "Abrir en Notion ↗")
                : `${t("Download the", "Descargar el")} ${resource.format} ↓`}
            </a>
            <button
              type="button"
              className={styles.closeText}
              onClick={onClose}
            >
              {t("Close", "Cerrar")}
            </button>
          </div>
        ) : (
          <>
            <header className={styles.header}>
              <span className={styles.eyebrow}>{t("Download", "Descarga")}</span>
              <h2 id="lead-modal-title" className={styles.title}>
                {resource.title}
              </h2>
              <p className={styles.body}>
                {t(
                  `Quick details before I hand you the ${resource.format}. I'll keep them for occasional related updates — no spam.`,
                  `Unos datos antes de darte el ${resource.format}. Los guardo para escribirte de vez en cuando sobre temas relacionados, sin spam.`
                )}
              </p>
            </header>

            <form className={styles.form} onSubmit={handleSubmit}>
              <label className={styles.field}>
                <span className={styles.label}>{t("Name", "Nombre")}</span>
                <input
                  ref={firstInputRef}
                  type="text"
                  className={styles.input}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("Your name", "Tu nombre")}
                  required
                  autoComplete="name"
                />
              </label>

              <label className={styles.field}>
                <span className={styles.label}>Email</span>
                <input
                  type="email"
                  className={styles.input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("you@company.com", "tu@empresa.com")}
                  required
                  autoComplete="email"
                />
              </label>

              <fieldset className={styles.fieldset}>
                <legend className={styles.label}>{t("I am a…", "Soy…")}</legend>
                <div className={styles.roleToggle}>
                  <button
                    type="button"
                    className={`${styles.roleBtn} ${roleKind === "business_owner" ? styles.roleBtnActive : ""}`}
                    onClick={() => {
                      setRoleKind("business_owner");
                      setRoleValue("");
                    }}
                  >
                    {t("Business owner", "Dueño de un negocio")}
                  </button>
                  <button
                    type="button"
                    className={`${styles.roleBtn} ${roleKind === "employee" ? styles.roleBtnActive : ""}`}
                    onClick={() => {
                      setRoleKind("employee");
                      setRoleValue("");
                    }}
                  >
                    {t("Employee", "Empleado")}
                  </button>
                </div>
              </fieldset>

              {roleKind && (
                <label className={styles.field}>
                  <span className={styles.label}>
                    {roleKind === "business_owner" ? t("Industry", "Sector") : t("Area", "Área")}
                  </span>
                  <select
                    className={styles.select}
                    value={roleValue}
                    onChange={(e) => setRoleValue(e.target.value)}
                    required
                  >
                    <option value="" disabled>
                      {t("Pick one…", "Elige…")}
                    </option>
                    {options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {locale === "es" ? opt.es : opt.label}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              {status === "error" && (
                <p className={styles.error}>
                  {locale === "es" ? "Algo ha fallado. Inténtalo de nuevo." : errorMsg || "Something went wrong. Try again."}
                </p>
              )}

              <button
                type="submit"
                className={styles.submit}
                disabled={!canSubmit}
              >
                {status === "submitting"
                  ? t("Preparing…", "Preparando…")
                  : resource.format === "Notion"
                    ? t("Open in Notion ↗", "Abrir en Notion ↗")
                    : `${t("Download the", "Descargar el")} ${resource.format} ↓`}
              </button>

              <p className={styles.footnote}>
                {t("Direct download. No spam.", "Descarga directa. Sin spam.")}
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

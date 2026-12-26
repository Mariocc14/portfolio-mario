/* /es/servicios: the offer for small companies in Spain. Same template and styles as the audit
   landings, with its own copy and a Spanish form. */
import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import styles from "./AppAudit.module.css";
import AuditSampleCard from "./AuditSampleCard";
import { BRANDS } from "./brands";
import { projectsFor } from "./content";
import { captureEvent } from "./posthog";
import { servicios } from "./servicios";
import { submitAudit } from "./submitLead";

type Status = "idle" | "sending" | "sent" | "error";

export default function AppServicios() {
  const [picked, setPicked] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    document.title = `${servicios.title} — Mario Calvo`;
  }, []);

  const proof = projectsFor("es").filter((p) => servicios.proof.includes(p.slug));

  const toggle = (opt: string) =>
    setPicked((cur) => (cur.includes(opt) ? cur.filter((o) => o !== opt) : [...cur, opt]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    const res = await submitAudit({
      niche: "es/servicios",
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      website: String(data.get("website") ?? ""),
      tools: picked,
    });
    setStatus(res.ok ? "sent" : "error");
    if (res.ok) captureEvent("audit_requested", { niche: "es/servicios", tools: picked });
  }

  return (
    <div className={styles.page} style={{ "--audit": "#5fd4b8" } as CSSProperties}>
      <nav className={styles.nav}>
        <a href="/es" className={styles.identity}>
          <span className={styles.name}>Mario Calvo</span>
          <span className={styles.role}>CRM y automatización</span>
        </a>
        <a href="#revision" className={styles.navCta}>Revisión gratis</a>
      </nav>

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>CRM y automatización para pymes</p>
            <h1 className={styles.title}>
              Ninguna consulta <em>sin responder.</em>
            </h1>
            <p className={styles.lede}>
              Alguien te pide información, nadie contesta a tiempo y acaba en otro sitio. Ordeno tus
              contactos en un CRM y monto la respuesta y el seguimiento automáticos, para que tu
              equipo dedique su tiempo a vender.
            </p>
            <div className={styles.ctas}>
              <a href="#revision" className={styles.primary}>Pedir revisión gratis</a>
              <a href="#que-incluye" className={styles.secondary}>Ver qué incluye</a>
            </div>
            <div className={styles.brands}>
              <p className={styles.brandsLabel}>Marcas con las que he trabajado</p>
              <ul className={styles.brandsList}>
                {BRANDS.map((b) => (
                  <li key={b.name}>
                    <span
                      role="img"
                      aria-label={b.name}
                      className={styles.brand}
                      style={{ "--logo": `url(${b.src})`, "--ratio": b.ratio, "--h": `${b.h}px` } as CSSProperties}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <AuditSampleCard sample={servicios.sample} />
        </section>

        <section id="que-incluye" className={styles.section}>
          <header className={styles.head}>
            <p className={styles.label}>Qué incluye</p>
            <h2 className={styles.h2}>
              Menos Excel, <em>más clientes.</em>
            </h2>
          </header>
          <ul className={styles.getGrid}>
            {servicios.includes.map((g) => (
              <li key={g.title} className={styles.getCard}>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.split}>
          <header className={styles.head}>
            <p className={styles.label}>Cómo empezamos</p>
            <h2 className={styles.h2}>
              Primero lo compruebo, <em>luego hablamos.</em>
            </h2>
          </header>
          <ol className={styles.list}>
            {servicios.steps.map((s, i) => (
              <li key={s.title} className={styles.step}>
                <span className={styles.stepNum}>0{i + 1}</span>
                <div>
                  <strong>{s.title}</strong>
                  <span>{s.body}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.sprint}>
          <div className={styles.sprintHead}>
            <p className={styles.label}>Si quieres que lo arregle</p>
            <h2 className={styles.sprintName}>{servicios.setup.name}</h2>
            <p className={styles.sprintAfter}>{servicios.setup.after}</p>
          </div>
          <ul className={styles.sprintItems}>
            {servicios.setup.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </section>

        <section className={styles.split}>
          <header className={styles.head}>
            <p className={styles.label}>Ya lo he hecho</p>
            <h2 className={styles.h2}>
              Trabajo que puedes <em>leer.</em>
            </h2>
          </header>
          <ul className={styles.list}>
            {proof.map((p) => (
              <li key={p.slug}>
                <a href={`/es/${p.slug}`} className={styles.proofRow}>
                  {p.brand?.icon ? (
                    <img src={p.brand.icon} alt="" width={32} height={32} loading="lazy" />
                  ) : (
                    <span className={styles.proofIcon} aria-hidden="true" />
                  )}
                  <span className={styles.proofText}>
                    <strong>{p.title}</strong>
                    <span>{p.brand?.name}</span>
                  </span>
                  <span className={styles.arrow} aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="revision" className={styles.requestRow}>
          <div className={styles.formCard}>
            {status === "sent" ? (
              <div className={styles.sent} role="status">
                <h2 className={styles.formTitle}>
                  Recibido. <em>Gracias.</em>
                </h2>
                <p>
                  Te respondo en dos días laborables para confirmarlo y preguntarte lo que me falte.
                  La revisión te llega alrededor de una semana después.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className={styles.form}>
                <h2 className={styles.formTitle}>
                  Pide tu <em>revisión gratis.</em>
                </h2>
                <label className={styles.field}>
                  <span>Nombre</span>
                  <input name="name" required autoComplete="name" placeholder="Tu nombre" />
                </label>
                <label className={styles.field}>
                  <span>Email</span>
                  <input name="email" type="email" required autoComplete="email" placeholder="tu@empresa.com" />
                </label>
                <label className={styles.field}>
                  <span>Web de tu empresa</span>
                  <input name="website" required autoComplete="url" inputMode="url" placeholder="tuempresa.es" />
                </label>
                <fieldset className={styles.chips}>
                  <legend>¿Por dónde te llegan las consultas?</legend>
                  <div>
                    {servicios.channels.map((o) => (
                      <button
                        key={o}
                        type="button"
                        aria-pressed={picked.includes(o)}
                        className={styles.chip}
                        onClick={() => toggle(o)}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <button type="submit" className={styles.primary} disabled={status === "sending"}>
                  {status === "sending" ? "Enviando…" : "Pedir revisión"}
                </button>
                {status === "error" && (
                  <p className={styles.error} role="alert">
                    No se ha podido enviar. Inténtalo de nuevo o escríbeme a mariocalvocst@gmail.com.
                  </p>
                )}
                <p className={styles.small}>
                  Guardo tus datos en Brevo, mi CRM, y los uso solo para responder a esta petición.
                  Puedes pedirme que los borre cuando quieras.
                </p>
              </form>
            )}
          </div>

          <div className={styles.faq}>
            <p className={styles.label}>Preguntas</p>
            <dl className={styles.list}>
              {servicios.faq.map((f) => (
                <div key={f.q} className={styles.faqItem}>
                  <dt>{f.q}</dt>
                  <dd>{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <a href="/es">Mario Calvo · CRM y automatización</a>
        <a href="https://www.linkedin.com/in/mariocalvocastillo/" target="_blank" rel="noopener noreferrer">
          LinkedIn ↗
        </a>
      </footer>
    </div>
  );
}

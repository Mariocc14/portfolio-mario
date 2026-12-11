/* Free audit landing page, one per outreach niche (/audit/braze, /audit/events).
   Not linked from the home: outreach messages link to the page for their niche. */
import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import styles from "./AppAudit.module.css";
import { auditBySlug } from "./audits";
import { projects } from "./projects";
import { submitAudit } from "./submitLead";
import { captureEvent } from "./posthog";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

export default function AppAudit({ slug }: { slug: string }) {
  const audit = auditBySlug(slug);
  const [picked, setPicked] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  useEffect(() => {
    document.title = audit ? `${audit.title} — Mario Calvo` : "Page not found — Mario Calvo";
  }, [audit]);

  if (!audit) {
    return (
      <div className={styles.page}>
        <main className={styles.notFound}>
          <h1>Page not found</h1>
          <a href="/">← Back to work</a>
        </main>
      </div>
    );
  }

  const proof = audit.proof
    .map((s) => projects.find((p) => p.slug === s))
    .filter((p): p is (typeof projects)[number] => Boolean(p));

  const toggle = (opt: string) =>
    setPicked((cur) => (cur.includes(opt) ? cur.filter((o) => o !== opt) : [...cur, opt]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!audit || status.kind === "sending") return;
    const data = new FormData(e.currentTarget);
    setStatus({ kind: "sending" });
    const res = await submitAudit({
      niche: audit.slug,
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      website: String(data.get("website") ?? ""),
      tools: picked,
    });
    if (res.ok) {
      setStatus({ kind: "sent" });
      captureEvent("audit_requested", { niche: audit.slug, tools: picked });
    } else {
      setStatus({ kind: "error", message: res.error });
    }
  }

  return (
    <div className={styles.page} style={{ "--audit": audit.accent } as CSSProperties}>
      <nav className={styles.nav}>
        <a href="/" className={styles.identity}>
          <span className={styles.name}>Mario Calvo</span>
          <span className={styles.role}>CRM &amp; Lifecycle</span>
        </a>
        <a href="#request" className={styles.navCta}>Get my free audit</a>
      </nav>

      <main className={styles.main}>
        {/* ============ HERO ============ */}
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>{audit.eyebrow}</p>
            <h1 className={styles.title}>
              {audit.headline} <em>{audit.headlineEm}</em>
            </h1>
            <p className={styles.lede}>{audit.lede}</p>
            <div className={styles.ctas}>
              <a href="#request" className={styles.primary}>Get my free audit</a>
              <a href="#what-you-get" className={styles.secondary}>See what you get</a>
            </div>
            <ul className={styles.facts}>
              {audit.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>

          <figure className={styles.sample} aria-label="Example of an audit result">
            <figcaption className={styles.sampleHead}>
              <span>Audit · {audit.sample.domain}</span>
              <span className={styles.sampleCount}>
                {audit.sample.rows.filter((r) => !r.ok).length} leaks
              </span>
            </figcaption>
            <ul className={styles.sampleRows}>
              {audit.sample.rows.map((r) => (
                <li key={r.when}>
                  <span className={styles.sampleWhen}>{r.when}</span>
                  <span>{r.what}</span>
                  <span
                    className={r.ok ? styles.dotOk : styles.dotLeak}
                    aria-label={r.ok ? "Working" : "Leak"}
                    role="img"
                  />
                </li>
              ))}
            </ul>
            <div className={styles.sampleFix}>
              <span className={styles.sampleFixLabel}>Fix 01 · rebuilt in your brand</span>
              <strong>{audit.sample.fix}</strong>
              <span className={styles.sampleLine} />
              <span className={`${styles.sampleLine} ${styles.sampleLineShort}`} />
            </div>
          </figure>
        </section>

        {/* ============ WHAT YOU GET ============ */}
        <section id="what-you-get" className={styles.section}>
          <header className={styles.head}>
            <p className={styles.label}>What you get</p>
            <h2 className={styles.h2}>
              A private page, <em>not a pitch deck.</em>
            </h2>
          </header>
          <ol className={styles.getGrid}>
            {audit.get.map((g, i) => (
              <li key={g.title} className={styles.getCard}>
                <span className={styles.num}>0{i + 1}</span>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ============ HOW IT WORKS ============ */}
        <section className={styles.split}>
          <header className={styles.head}>
            <p className={styles.label}>How it works</p>
            <h2 className={styles.h2}>
              Three steps, <em>one of them yours.</em>
            </h2>
          </header>
          <ol className={styles.list}>
            {audit.steps.map((s, i) => (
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

        {/* ============ THE PAID NEXT STEP ============ */}
        <section className={styles.sprint}>
          <div className={styles.sprintHead}>
            <p className={styles.label}>If you want me to fix it</p>
            <h2 className={styles.sprintName}>{audit.sprint.name}</h2>
            <p className={styles.sprintTerms}>
              <span>Fixed scope, fixed price</span>
              <span className={styles.sprintDuration}>{audit.sprint.duration}</span>
            </p>
            <p className={styles.sprintAfter}>
              The price is agreed after the audit, once we both know what needs doing. {audit.sprint.after}
            </p>
          </div>
          <ul className={styles.sprintItems}>
            {audit.sprint.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </section>

        {/* ============ PROOF ============ */}
        <section className={styles.split}>
          <header className={styles.head}>
            <p className={styles.label}>Done before</p>
            <h2 className={styles.h2}>
              Work you can <em>read.</em>
            </h2>
            <p className={styles.stack}>{audit.stack}</p>
          </header>
          <ul className={styles.list}>
            {proof.map((p) => (
              <li key={p.slug}>
                <a href={`/${p.slug}`} className={styles.proofRow}>
                  {p.brand?.icon ? (
                    <img src={p.brand.icon} alt="" width={32} height={32} loading="lazy" />
                  ) : (
                    <span className={styles.proofIcon} aria-hidden="true" />
                  )}
                  <span className={styles.proofText}>
                    <strong>{p.title}</strong>
                    <span>{p.company}</span>
                  </span>
                  <span className={styles.arrow} aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ============ FORM + FAQ ============ */}
        <section id="request" className={styles.requestRow}>
          <div className={styles.formCard}>
            {status.kind === "sent" ? (
              <div className={styles.sent} role="status">
                <h2 className={styles.formTitle}>
                  Got it. <em>Thank you.</em>
                </h2>
                <p>
                  I'll reply within two working days to confirm and ask anything I need. Your audit
                  lands about a week after that.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className={styles.form}>
                <h2 className={styles.formTitle}>
                  Get a personalized <em>free audit.</em>
                </h2>
                <label className={styles.field}>
                  <span>Name</span>
                  <input name="name" required autoComplete="name" placeholder="Your name" />
                </label>
                <label className={styles.field}>
                  <span>Work email</span>
                  <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
                </label>
                <label className={styles.field}>
                  <span>{audit.form.siteLabel}</span>
                  <input name="website" required autoComplete="url" inputMode="url" placeholder="yourcompany.com" />
                </label>
                <fieldset className={styles.chips}>
                  <legend>{audit.form.question}</legend>
                  <div>
                    {audit.form.options.map((o) => (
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
                <button type="submit" className={styles.primary} disabled={status.kind === "sending"}>
                  {status.kind === "sending" ? "Sending…" : "Send it my way"}
                </button>
                {status.kind === "error" && (
                  <p className={styles.error} role="alert">{status.message}</p>
                )}
                <p className={styles.small}>
                  I'll reply within two working days. No newsletter, and your details go nowhere else.
                </p>
              </form>
            )}
          </div>

          <div className={styles.faq}>
            <p className={styles.label}>Questions</p>
            <dl className={styles.list}>
              {audit.faq.map((f) => (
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
        <a href="/">Mario Calvo · CRM &amp; Lifecycle</a>
        <a href="https://www.linkedin.com/in/mariocalvocastillo/" target="_blank" rel="noopener noreferrer">
          LinkedIn ↗
        </a>
      </footer>
    </div>
  );
}

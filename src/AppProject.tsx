import { useEffect } from "react";
import styles from "./AppProject.module.css";
import { spotlight } from "./spotlight";
import { getProjectBySlug, getNeighbours } from "./projects";
import ChannelMockups from "./ChannelMockups";

export default function AppProject({ slug }: { slug: string }) {
  const project = getProjectBySlug(slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Mario Calvo`;
    } else {
      document.title = "Project not found — Mario Calvo";
    }
  }, [project]);

  if (!project) {
    return (
      <div className={styles.page}>
        <div className={styles.notFound}>
          <h1>Project not found</h1>
          <a href="/">← Back to work</a>
        </div>
      </div>
    );
  }

  const { prev, next } = getNeighbours(slug);

  return (
    <div className={styles.page}>
      <a href="/" className={styles.back}>
        <span className={styles.backArrow}>←</span> Back
      </a>

      <main className={styles.main}>
        {/* ============ HEADER ============ */}
        <header className={styles.header}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowNum}>{project.num}</span>
            <span className={styles.eyebrowSep}>·</span>
            <span>
              {project.company}, {project.year}
            </span>
          </div>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.subtitle}>{project.shortDesc}</p>
        </header>

        {/* ============ INFO GRID ============ */}
        <section className={styles.infoGrid}>
          <div className={styles.infoBlock}>
            <p className={styles.infoLabel}>My role</p>
            <p className={styles.infoBody}>{project.role}</p>
          </div>
          <div className={styles.infoBlock}>
            <p className={styles.infoLabel}>Tools</p>
            <p className={styles.infoBody}>{project.tools.join(", ")}</p>
          </div>
          <div className={styles.infoBlock}>
            <p className={styles.infoLabel}>Timeline</p>
            <p className={styles.infoBody}>{project.timeline}</p>
          </div>
          <div className={styles.infoBlockWide}>
            <p className={styles.infoLabel}>Overview</p>
            <p className={styles.infoBody}>{project.longDesc}</p>
          </div>
        </section>

        {/* ============ HIGHLIGHTS ============ */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>The challenge</p>
          <p className={styles.sectionBody}>{project.challenge}</p>
        </section>

        <section className={styles.section}>
          <p className={styles.sectionLabel}>The solution</p>
          <ul className={styles.bulletList}>
            {project.solution.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section className={styles.section}>
          <p className={styles.sectionLabel}>Outcome</p>
          <ul className={styles.bulletList}>
            {project.outcome.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        {/* ============ CHANNELS ============ */}
        {project.phases?.some((p) => p.artifacts?.length) && (
          <section className={styles.gallery}>
            <p className={styles.sectionLabel}>Channels, phase by phase</p>
            <ChannelMockups phases={project.phases} brand={project.brand} />
          </section>
        )}

        {/* ============ REAL SENDS ============ */}
        {project.galleryKind === "none" ? null : project.galleryKind === "transactional" && project.transactionalEmails ? (
          <section className={styles.gallery}>
            <p className={styles.sectionLabel}>Transactional emails</p>
            <TransactionalEmails emails={project.transactionalEmails} />
          </section>
        ) : project.galleryKind === "panel" && project.gallery[0] ? (
          <section className={styles.gallery}>
            <p className={styles.sectionLabel}>Gallery</p>
            <div className={styles.panelLayout}>
              <figure className={`${styles.panelFeed} spotlight`} {...spotlight}>
                <img src={project.gallery[0].src} alt={project.gallery[0].alt} loading="lazy" />
                <figcaption>The feed</figcaption>
              </figure>
              {project.panelCards && project.panelCards.length > 0 && (
                <div className={styles.panelCardsWrap}>
                  <p className={styles.panelCardsLabel}>Cards from it, one per launch</p>
                  <div className={styles.panelCards}>
                    {project.panelCards.map((c) => (
                      <figure key={c.src} className={`${styles.panelCard} spotlight`} {...spotlight}>
                        <img src={c.src} alt={c.alt} loading="lazy" />
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        ) : project.gallery.length > 0 ? (
          <section className={styles.gallery}>
            <p className={styles.sectionLabel}>{project.phases ? "Real sends" : "Gallery"}</p>
            <div className={styles.galleryGrid}>
              {project.gallery.map((g, i) => (
                <figure
                  key={`${g.src}-${i}`}
                  className={`${styles.galleryItem} ${g.dark ? styles.galleryItemDark : ""} spotlight`}
                  {...spotlight}
                >
                  <img src={g.src} alt={g.alt} loading="lazy" />
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {/* ============ PREV / NEXT ============ */}
        <nav className={styles.pager} aria-label="Project navigation">
          {prev ? (
            <a className={styles.pagerLink} href={`/${prev.slug}`}>
              <span className={styles.pagerDir}>← Previous</span>
              <span className={styles.pagerTitle}>{prev.title}</span>
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a className={`${styles.pagerLink} ${styles.pagerLinkRight}`} href={`/${next.slug}`}>
              <span className={styles.pagerDir}>Next →</span>
              <span className={styles.pagerTitle}>{next.title}</span>
            </a>
          ) : (
            <a className={`${styles.pagerLink} ${styles.pagerLinkRight}`} href="/">
              <span className={styles.pagerDir}>All work →</span>
              <span className={styles.pagerTitle}>Back to selected work</span>
            </a>
          )}
        </nav>

        {/* ============ FOOTER ============ */}
        <footer className={styles.footer}>
          <span className={styles.footerCopy}>© {new Date().getFullYear()} Mario Calvo</span>
        </footer>
      </main>
    </div>
  );
}

/* ============ Transactional emails (4 email frames) ============ */
function TransactionalEmails({
  emails,
}: {
  emails: { src: string; label: string; subject: string }[];
}) {
  return (
    <div className={styles.txEmails}>
      {emails.map((email) => (
        <article key={email.src} className={`${styles.txEmail} spotlight`} {...spotlight}>
          <div className={styles.txEmailChrome}>
            <span className={styles.mockupChromeDot} style={{ background: "#ff5f57" }} />
            <span className={styles.mockupChromeDot} style={{ background: "#febc2e" }} />
            <span className={styles.mockupChromeDot} style={{ background: "#28c840" }} />
            <span className={styles.txEmailMeta}>
              <img src="/fever-logo.png" alt="Fever" className={styles.mockupChromeLogo} />
              <span className={styles.mockupChromeSep}>·</span>
              {email.subject}
            </span>
          </div>
          <img
            src={email.src}
            alt={email.label}
            className={styles.txEmailImg}
            loading="lazy"
          />
          <span className={styles.txEmailLabel}>{email.label}</span>
        </article>
      ))}
    </div>
  );
}

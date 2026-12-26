import { useEffect } from "react";
import styles from "./AppProject.module.css";
import { getNeighbours, projectsFor } from "./content";
import { useHref, useLocale, useT } from "./i18n";
import ChannelMockups from "./ChannelMockups";
import PhoneCarousel from "./PhoneCarousel";
import PanelSwitcher from "./PanelSwitcher";

export default function AppProject({ slug }: { slug: string }) {
  const locale = useLocale();
  const t = useT();
  const href = useHref();
  const project = projectsFor(locale).find((p) => p.slug === slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Mario Calvo`;
    } else {
      document.title = locale === "es" ? "Proyecto no encontrado — Mario Calvo" : "Project not found — Mario Calvo";
    }
  }, [project, locale]);

  if (!project) {
    return (
      <div className={styles.page}>
        <div className={styles.notFound}>
          <h1>{t("Project not found", "Proyecto no encontrado")}</h1>
          <a href={href("/")}>← {t("Back to work", "Volver a proyectos")}</a>
        </div>
      </div>
    );
  }

  const { prev, next } = getNeighbours(slug, locale);

  return (
    <div className={styles.page}>
      <a href={href("/")} className={styles.back}>
        <span className={styles.backArrow}>←</span> {t("Back", "Volver")}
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
            <p className={styles.infoLabel}>{t("My role", "Mi papel")}</p>
            <p className={styles.infoBody}>{project.role}</p>
          </div>
          <div className={styles.infoBlock}>
            <p className={styles.infoLabel}>{t("Tools", "Herramientas")}</p>
            <p className={styles.infoBody}>{project.tools.join(", ")}</p>
          </div>
          <div className={styles.infoBlock}>
            <p className={styles.infoLabel}>{t("Timeline", "Duración")}</p>
            <p className={styles.infoBody}>{project.timeline}</p>
          </div>
          <div className={styles.infoBlockWide}>
            <p className={styles.infoLabel}>{t("Overview", "Resumen")}</p>
            <p className={styles.infoBody}>{project.longDesc}</p>
          </div>
        </section>

        {/* ============ HIGHLIGHTS ============ */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>{t("The challenge", "El reto")}</p>
          <p className={styles.sectionBody}>{project.challenge}</p>
        </section>

        <section className={styles.section}>
          <p className={styles.sectionLabel}>{t("The solution", "La solución")}</p>
          <ul className={styles.bulletList}>
            {project.solution.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section className={styles.section}>
          <p className={styles.sectionLabel}>{t("Outcome", "Resultado")}</p>
          <ul className={styles.bulletList}>
            {project.outcome.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        {/* ============ CHANNELS ============ */}
        {project.phases?.some((p) => p.artifacts?.length) && (
          <section className={styles.gallery}>
            <p className={styles.sectionLabel}>{t("Channels, phase by phase", "Los canales, fase a fase")}</p>
            <ChannelMockups phases={project.phases} brand={project.brand} />
          </section>
        )}

        {/* ============ REAL SENDS ============ */}
        {project.galleryKind === "none" ? null : project.galleryKind === "panel" && project.panelViews?.length ? (
          <section className={styles.gallery}>
            <p className={styles.sectionLabel}>{t("In the product", "En el producto")}</p>
            <PanelSwitcher views={project.panelViews} />
          </section>
        ) : project.gallery.length > 0 ? (
          <section className={styles.gallery}>
            <p className={styles.sectionLabel}>{project.phases ? t("Real sends", "Envíos reales") : t("Gallery", "Galería")}</p>
            <PhoneCarousel slides={project.gallery} />
          </section>
        ) : null}

        {/* ============ PREV / NEXT ============ */}
        <nav className={styles.pager} aria-label={t("Project navigation", "Navegación entre proyectos")}>
          {prev ? (
            <a className={styles.pagerLink} href={href(`/${prev.slug}`)}>
              <span className={styles.pagerDir}>← {t("Previous", "Anterior")}</span>
              <span className={styles.pagerTitle}>{prev.title}</span>
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a className={`${styles.pagerLink} ${styles.pagerLinkRight}`} href={href(`/${next.slug}`)}>
              <span className={styles.pagerDir}>{t("Next", "Siguiente")} →</span>
              <span className={styles.pagerTitle}>{next.title}</span>
            </a>
          ) : (
            <a className={`${styles.pagerLink} ${styles.pagerLinkRight}`} href={href("/")}>
              <span className={styles.pagerDir}>{t("All work", "Todos los proyectos")} →</span>
              <span className={styles.pagerTitle}>{t("Back to selected work", "Volver a los proyectos")}</span>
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

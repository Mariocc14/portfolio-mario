import { useEffect, useState } from "react";
import styles from "./AppResources.module.css";
import { resourcesFor } from "./content";
import { localHref, useHref, useLocale, useT } from "./i18n";
import { spotlight } from "./spotlight";

const DOC_TITLE = { en: "Resources — Mario Calvo", es: "Recursos — Mario Calvo" };

export default function AppResources() {
  const [menuOpen, setMenuOpen] = useState(false);
  const locale = useLocale();
  const t = useT();
  const href = useHref();

  useEffect(() => {
    document.title = DOC_TITLE[locale];
  }, [locale]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className={styles.page}>
      {/* ============ NAV ============ */}
      <nav className={styles.nav}>
        <a href={href("/")} className={styles.navIdentity}>
          <span className={styles.navName}>Mario Calvo</span>
          <span className={styles.navRole}>{t("CRM & Lifecycle", "CRM y automatización")}</span>
        </a>
        <div className={styles.navPill}>
          <a href={href("/")}>{t("Work", "Proyectos")}</a>
          {locale === "es" && <a href="/es/servicios">Servicios</a>}
          <a href={href("/info")}>{t("Info", "Sobre mí")}</a>
          <a href={href("/resources")} className={styles.navPillActive}>{t("Resources", "Recursos")}</a>
        </div>
        <div className={styles.navSocials}>
          <a
            href="https://www.linkedin.com/in/mariocalvocastillo/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <span className={styles.tinyArrow}>↗</span>
          </a>
          <a href="mailto:mariocalvocst@gmail.com">
            Email <span className={styles.tinyArrow}>↗</span>
          </a>
          <a href={localHref("/resources", locale === "es" ? "en" : "es")} hrefLang={t("es", "en")} lang={t("es", "en")} aria-label={t("Ver en español", "View in English")}>{t("ES", "EN")}</a>
        </div>
        <button
          type="button"
          className={styles.navToggle}
          aria-label={menuOpen ? t("Close menu", "Cerrar menú") : t("Open menu", "Abrir menú")}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      <div
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""}`}
      >
        <a href={href("/")} className={styles.mobileMenuLink}>{t("Work", "Proyectos")}</a>
        {locale === "es" && <a href="/es/servicios" className={styles.mobileMenuLink}>Servicios</a>}
        <a href={href("/info")} className={styles.mobileMenuLink}>{t("Info", "Sobre mí")}</a>
        <a href={href("/resources")} className={styles.mobileMenuLinkActive}>{t("Resources", "Recursos")}</a>
        <div className={styles.mobileMenuDivider} />
        <a
          href="https://www.linkedin.com/in/mariocalvocastillo/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mobileMenuSocial}
        >
          LinkedIn <span className={styles.tinyArrow}>↗</span>
        </a>
        <a
          href="mailto:mariocalvocst@gmail.com"
          className={styles.mobileMenuSocial}
        >
          Email <span className={styles.tinyArrow}>↗</span>
        </a>
        <a href={localHref("/resources", locale === "es" ? "en" : "es")} hrefLang={t("es", "en")} lang={t("es", "en")} aria-label={t("Ver en español", "View in English")} className={styles.mobileMenuSocial}>{t("Español", "English")}</a>
      </div>

      <main className={styles.main}>
        {/* ============ HEADER ============ */}
        <header className={styles.header}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            <span className={styles.eyebrowText}>{t("Resources", "Recursos")}</span>
          </div>
          <h1 className={styles.title}>
            {t(<>Playbooks &amp; <em>guides</em>.</>, <>Guías <em>prácticas</em>.</>)}
          </h1>
          <p className={styles.intro}>
            {t(
              "Practical notes from the trenches — deliverability, lifecycle automation, CRM × product integrations. Pick one, drop your email, and I'll send it over.",
              "Notas prácticas del día a día: entregabilidad, automatización, CRM e IA. Se leen aquí mismo, y algunas se pueden descargar."
            )}
          </p>
        </header>

        {/* ============ LIST ============ */}
        <section className={styles.list}>
          {resourcesFor(locale).map((r) => (
            <a
              key={r.slug}
              href={href(`/resources/${r.slug}`)}
              className={`${styles.card} spotlight`}
              {...spotlight}
            >
              <div className={styles.cardHead}>
                <div className={styles.cardMeta}>
                  <span className={styles.cardCategory}>{r.category}</span>
                  <span className={styles.cardDot}>·</span>
                  {r.format && (
                    <>
                      <span>{r.format}</span>
                      <span className={styles.cardDot}>·</span>
                    </>
                  )}
                  <span>{r.readingTime} {t("read", "de lectura")}</span>
                  <span className={styles.cardLang}>{r.language.toUpperCase()}</span>
                </div>
              </div>
              <h2 className={styles.cardTitle}>{r.title}</h2>
              <p className={styles.cardSubtitle}>{r.subtitle}</p>
              <span className={styles.cardCta}>
                {r.downloadHref ? t("Read & download", "Leer y descargar") : t("Read", "Leer")}{" "}
                <span className={styles.cardArrow}>→</span>
              </span>
            </a>
          ))}
        </section>

        {/* ============ FOOTER ============ */}
        <footer className={styles.footer}>
          <div className={styles.footerTop}>
            <span>&nbsp;</span>
            <div className={styles.footerLinks}>
              <a href="mailto:mariocalvocst@gmail.com">
                Email <span className={styles.tinyArrow}>↗</span>
              </a>
              <a
                href="https://www.linkedin.com/in/mariocalvocastillo/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <span className={styles.tinyArrow}>↗</span>
              </a>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <div className={styles.footerSig}>
              <span>© {new Date().getFullYear()} Mario Calvo</span>
              <span className={styles.footerNoteSmall}>
                {t("Made with", "Hecho con")} <span className={styles.heart}>♥</span> {t("and the collaboration of my cat buddy.", "y la colaboración de mi gato.")}
              </span>
            </div>
            <span>{t("Built with React + Vite", "Hecho con React + Vite")}</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

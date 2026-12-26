import { useEffect, useState, type ReactNode } from "react";
import styles from "./AppInfo.module.css";
import { spotlight } from "./spotlight";
import { localHref, useHref, useLocale, useT } from "./i18n";

const DOC_TITLE = { en: "Info — Mario Calvo", es: "Sobre mí — Mario Calvo" };

export default function AppInfo() {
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
          <a href={href("/info")} className={styles.navPillActive}>{t("Info", "Sobre mí")}</a>
          <a href={href("/resources")}>{t("Resources", "Recursos")}</a>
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
          <a href={localHref("/info", locale === "es" ? "en" : "es")} hrefLang={t("es", "en")} lang={t("es", "en")} aria-label={t("Ver en español", "View in English")}>{t("ES", "EN")}</a>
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
        <a href={href("/info")} className={styles.mobileMenuLinkActive}>{t("Info", "Sobre mí")}</a>
        <a href={href("/resources")} className={styles.mobileMenuLink}>{t("Resources", "Recursos")}</a>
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
        <a href={localHref("/info", locale === "es" ? "en" : "es")} hrefLang={t("es", "en")} lang={t("es", "en")} aria-label={t("Ver en español", "View in English")} className={styles.mobileMenuSocial}>{t("Español", "English")}</a>
      </div>

      <main className={styles.main}>
        {/* ============ INTRO ============ */}
        <header className={styles.intro}>
          <div className={styles.avatarWrap}>
            <img
              src="/imagen_perfil/mario-avatar.png"
              alt="Mario Calvo"
              className={styles.avatar}
              loading="eager"
            />
          </div>
          <h1 className={styles.name}>Mario Calvo</h1>
          <p className={styles.role}>
            {t("CRM & Lifecycle Consultant. Based in Spain.", "Consultor de CRM y automatización, en España.")}
          </p>
        </header>

        {locale === "es" ? <BioEs /> : <BioEn />}

        <Section label={t("Get in touch", "Contacto")}>
          <div className={styles.contactLinks}>
            <a
              className={`${styles.contactLink} spotlight`}
              href="mailto:mariocalvocst@gmail.com"
              {...spotlight}
            >
              <span className={styles.contactLinkLabel}>Email</span>
              <span className={styles.contactLinkValue}>mariocalvocst@gmail.com</span>
              <span className={styles.tinyArrow}>→</span>
            </a>
            <a
              className={`${styles.contactLink} spotlight`}
              {...spotlight}
              href="https://www.linkedin.com/in/mariocalvocastillo/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.contactLinkLabel}>LinkedIn</span>
              <span className={styles.contactLinkValue}>/in/mariocalvocastillo</span>
              <span className={styles.tinyArrow}>↗</span>
            </a>
          </div>
        </Section>

        {/* ============ FOOTER ============ */}
        <footer className={styles.footer}>
          <span className={styles.footerCopy}>© {new Date().getFullYear()} Mario Calvo</span>
        </footer>
      </main>
    </div>
  );
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionLabelRow}>
        <span className={styles.sectionLine} />
        <span className={styles.sectionLabel}>{label}</span>
      </div>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}

/* Two versions of the same text, not a line-by-line translation. */
function BioEn() {
  return (
    <>
      <Section label="Background">
        <p>
          I trained in Law before specialising in digital marketing and
          automation. The combination — strategic thinking from one, practical
          execution from the other — has shaped how I work in every role since,
          across small teams and international companies.
        </p>
        <p>
          My career started in retail with a wide-angle view of digital
          marketing: content, social, email, the full mix. From there I became
          the sole marketer at a startup, owning acquisition and activation
          alone — which forced a results-oriented mindset, fast iteration and
          constant optimisation.
        </p>
      </Section>

      <Section label="What I do">
        <p>
          For the last several years I've specialised in <strong>CRM</strong> and{" "}
          <strong>lifecycle automation</strong>. I design and ship the
          communication systems that sit underneath the user journey: built
          across <strong>Salesforce Marketing Cloud</strong>,{" "}
          <strong>Braze</strong> and <strong>Odoo</strong>, segmented with SQL,
          templated with HTML and CSS, and orchestrated across email, push and
          in-app — rolled out across multiple markets and verticals.
        </p>
        <p>
          The approach is the same regardless of the vertical: improve the
          user experience, ship systems that scale, and tie every campaign
          back to a business outcome. I also work closely with product teams
          to integrate new features into the lifecycle and tighten the
          customer journey.
        </p>
      </Section>

      <Section label="Currently">
        <p>
          Part of the team at The Knot Worldwide, applying my CRM and lifecycle experience there.
          Before that I was at Magnific, an AI creative platform. In parallel, I&rsquo;m exploring
          how AI can sharpen automation work — practical solutions that ship fast and generate real
          business impact.
        </p>
      </Section>

      <Section label="Outside work">
        <p>
          I sit at the intersection of technology, creativity and business. I
          produce my own music, which keeps the creative muscle alive and
          sharpens my sensitivity to content and communication. I'm also
          obsessive about personal development — habits, performance,
          continuous improvement — which is the seed for{" "}
          <a
            href="https://monkway.app"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.inlineLink}
          >
            Monkway
          </a>
          , a habits app I built around it.
        </p>
        <p>
          On the business side, I'm co-founding{" "}
          <a
            href="https://web-production-98b02b.up.railway.app/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.inlineLink}
          >
            Sprintia
          </a>
          , an AI voice assistant for small businesses — built on ElevenLabs
          and Google Calendar, with a customer app and an internal CMS.
        </p>
      </Section>

      <Section label="How I work">
        <p>
          Resolute, adaptable, results-oriented. Comfortable in dynamic
          environments that demand autonomy and strategic thinking. I'm always
          open to collaborate on projects where I can add value through
          automation, process optimisation and improving the user experience.
        </p>
      </Section>
    </>
  );
}

function BioEs() {
  return (
    <>
      <Section label="De dónde vengo">
        <p>
          Estudié Derecho antes de especializarme en marketing digital y automatización. Esa
          mezcla, el criterio de lo primero y la práctica de lo segundo, ha marcado mi forma de
          trabajar desde entonces, tanto en equipos pequeños como en empresas internacionales.
        </p>
        <p>
          Empecé en el comercio minorista, con una visión amplia del marketing digital: contenido,
          redes, email, de todo un poco. De ahí pasé a ser el único responsable de marketing de una
          startup, a cargo de la captación y la activación. Aprendí a priorizar, a probar rápido y a
          no dejar de mejorar.
        </p>
      </Section>

      <Section label="Qué hago">
        <p>
          Desde hace varios años me dedico al <strong>CRM</strong> y a la{" "}
          <strong>automatización del ciclo de vida</strong> del cliente. Diseño y monto los sistemas
          de comunicación que acompañan al usuario: en{" "}
          <strong>Salesforce Marketing Cloud</strong>, <strong>Braze</strong> y{" "}
          <strong>Odoo</strong>, segmentados con SQL, maquetados en HTML y CSS y coordinados entre
          email, push e in-app, en varios mercados y tipos de negocio.
        </p>
        <p>
          El enfoque es siempre el mismo: mejorar la experiencia del usuario, montar sistemas que
          aguanten el crecimiento y relacionar cada campaña con un resultado de negocio. También
          trabajo codo con codo con los equipos de producto para que lo nuevo llegue bien al cliente.
        </p>
      </Section>

      <Section label="Ahora">
        <p>
          Desde diciembre de 2026 soy Global CRM Automation Manager en The Knot Worldwide. Antes estuve en Magnific, una plataforma creativa con IA. En paralelo, exploro
          cómo la IA puede mejorar la automatización con soluciones prácticas, rápidas de poner en
          marcha y con impacto real.
        </p>
        <p>
          También ayudo a empresas pequeñas a{" "}
          <a href="/es/servicios" className={styles.inlineLink}>ordenar su CRM y responder a todas sus consultas</a>,
          y me interesa{" "}
          <a href="/es/formacion" className={styles.inlineLink}>dar clase de CRM, automatización e IA aplicada</a>.
        </p>
      </Section>

      <Section label="Fuera del trabajo">
        <p>
          Me muevo entre la tecnología, la creatividad y el negocio. Produzco mi propia música, que
          me mantiene despierto en lo creativo y me afina el oído para el contenido. Y me obsesiona
          el desarrollo personal: los hábitos, el rendimiento, mejorar un poco cada día. De ahí
          nació{" "}
          <a href="https://monkway.app" target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>
            Monkway
          </a>
          , una app de hábitos.
        </p>
        <p>
          En la parte de negocio, soy cofundador de{" "}
          <a
            href="https://web-production-98b02b.up.railway.app/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.inlineLink}
          >
            Sprintia
          </a>
          , un asistente de voz con IA para pequeños negocios, hecho con ElevenLabs y Google
          Calendar, con una app para el cliente y un CMS propio.
        </p>
      </Section>

      <Section label="Cómo trabajo">
        <p>
          Resolutivo, adaptable y orientado a resultados. Me siento cómodo en entornos que cambian y
          que piden autonomía y criterio. Siempre estoy abierto a proyectos en los que pueda aportar
          con automatización, mejora de procesos y una mejor experiencia para el usuario.
        </p>
      </Section>
    </>
  );
}

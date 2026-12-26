import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import styles from "./App.module.css";
import { BRANDS } from "./brands";
import { projectsFor } from "./content";
import { localHref, useHref, useLocale, useT } from "./i18n";
import type { ProjectDetail } from "./projects";
import { spotlight } from "./spotlight";
import { captureEvent } from "./posthog";
import { PhaseRow } from "./ChannelMockups";
import { GlassButton } from "./components/liquid-glass/glass-button";
import Builds from "./Builds";

const DOC_TITLE = {
  en: "Mario Calvo — CRM & Lifecycle Marketing Consultant",
  es: "Mario Calvo — Consultor de CRM y automatización",
};

const HEADLINE_WORDS = {
  en: ["I", "build", "systems,", "journeys", "&"],
  es: ["Diseño", "sistemas,", "journeys", "y"],
};

/* Spanish home only: the hero's main button asks who is visiting and each answer opens the page
   written for them. */
const VISITORS = [
  { type: "empresa", href: "/es/servicios", title: "Tengo una empresa", body: "Quiero ordenar mi CRM y responder antes a mis clientes" },
  { type: "docencia", href: "/es/formacion", title: "Busco un profesor", body: "Para una universidad, una escuela o un curso" },
  { type: "contratacion", href: "/es/info", title: "Estoy contratando", body: "Quiero conocer tu experiencia" },
];

/* Reveals any element carrying the `reveal` class as it scrolls into view. Runs again when
   `key` changes, so elements mounted later (the work list behind its button) are picked up. */
function useScrollReveal(key: unknown) {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>(`.${styles.reveal}`)
    );
    if (els.length === 0) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) {
      els.forEach((el) => el.classList.add(styles.revealVisible));
      return;
    }

    // Opt in to the hidden start state only now that we know the observer will run.
    document.documentElement.classList.add("js-reveal");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealVisible);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    els.forEach((el) => io.observe(el));

    // Safety net: if nothing has revealed shortly after mount — a zero-height viewport, a
    // container the observer cannot measure — show everything rather than leave a blank page.
    const failsafe = window.setTimeout(() => {
      const stillHidden = els.filter((el) => !el.classList.contains(styles.revealVisible));
      if (stillHidden.length === els.length) {
        document.documentElement.classList.remove("js-reveal");
      }
    }, 1200);

    return () => {
      window.clearTimeout(failsafe);
      io.disconnect();
    };
  }, [key]);
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const locale = useLocale();
  const t = useT();
  const href = useHref();
  const projects = projectsFor(locale);
  const headline = HEADLINE_WORDS[locale];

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

  // The work list stays behind a button until asked for: the home reads hero, about, then
  // one clear way into the case studies. A link to #work opens it too.
  const [workOpen, setWorkOpen] = useState(false);
  const openWork = useCallback((e?: ReactMouseEvent) => {
    e?.preventDefault();
    setWorkOpen(true);
    captureEvent("work_opened");
    requestAnimationFrame(() => {
      document.getElementById("work")?.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.location.hash !== "#work") history.replaceState(null, "", "#work");
    });
  }, []);

  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash !== "#work") return;
      setWorkOpen(true);
      // The section only exists once open, so the browser's own jump to #work missed it.
      requestAnimationFrame(() => document.getElementById("work")?.scrollIntoView({ block: "start" }));
    };
    const raf = requestAnimationFrame(fromHash);
    window.addEventListener("hashchange", fromHash);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  useScrollReveal(workOpen);

  // The hero swaps its headline for the question. Focus follows the swap both ways, so keyboard
  // and screen reader users land on what just appeared.
  const [asking, setAsking] = useState(false);
  const questionRef = useRef<HTMLHeadingElement>(null);
  const askRef = useRef<HTMLDivElement>(null);
  const wasAsking = useRef(false);
  useEffect(() => {
    if (asking) questionRef.current?.focus({ preventScroll: true });
    else if (wasAsking.current) askRef.current?.querySelector("button")?.focus({ preventScroll: true });
    wasAsking.current = asking;
    if (!asking) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAsking(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [asking]);

  return (
    <div className={styles.page}>
      {/* ============ NAV ============ */}
      <nav className={styles.nav}>
        <a href={href("/")} className={styles.navIdentity}>
          <span className={styles.navName}>Mario Calvo</span>
          <span className={styles.navRole}>{t("CRM & Lifecycle", "CRM y automatización")}</span>
        </a>
        <div className={styles.navPill}>
          <a href={href("/")} className={styles.navPillActive}>{t("Work", "Proyectos")}</a>
          {locale === "es" && <a href="/es/servicios">Servicios</a>}
          <a href={href("/info")}>{t("Info", "Sobre mí")}</a>
          <a href={href("/resources")}>{t("Resources", "Recursos")}</a>
        </div>
        <div className={styles.navSocials}>
          <GlassButton asChild size="sm">
            <a
              href="https://www.linkedin.com/in/mariocalvocastillo/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span className={styles.tinyArrow}>↗</span>
            </a>
          </GlassButton>
          <GlassButton asChild size="sm">
            <a href="mailto:mariocalvocst@gmail.com" data-analytics-name="Contactar por email - Hero">
              Email <span className={styles.tinyArrow}>↗</span>
            </a>
          </GlassButton>
          <GlassButton asChild size="sm">
            <a href={localHref("/", locale === "es" ? "en" : "es")} hrefLang={t("es", "en")} lang={t("es", "en")} aria-label={t("Ver en español", "View in English")}>{t("ES", "EN")}</a>
          </GlassButton>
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
        <a href={href("/")} className={styles.mobileMenuLinkActive}>{t("Work", "Proyectos")}</a>
        {locale === "es" && <a href="/es/servicios" className={styles.mobileMenuLink}>Servicios</a>}
        <a href={href("/info")} className={styles.mobileMenuLink}>{t("Info", "Sobre mí")}</a>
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
        <a href={localHref("/", locale === "es" ? "en" : "es")} hrefLang={t("es", "en")} lang={t("es", "en")} aria-label={t("Ver en español", "View in English")} className={styles.mobileMenuSocial}>{t("Español", "English")}</a>
      </div>

      <main className={styles.main} id="top">
        {/* ============ HERO ============ */}
        <section className={styles.hero}>
          <div className={`${styles.heroWindow} spotlight`} style={{ "--spot-size": "560px", "--spot-strength": "0.10" } as React.CSSProperties} {...spotlight}>
            <div className={styles.heroChrome}>
              <span className={`${styles.heroDot} ${styles.heroDotR}`} />
              <span className={`${styles.heroDot} ${styles.heroDotY}`} />
              <span className={`${styles.heroDot} ${styles.heroDotG}`} />
              <span className={styles.heroPlus}>+</span>
            </div>
            {asking ? (
            <div className={`${styles.heroBody} ${styles.askBody}`}>
              <h1 ref={questionRef} tabIndex={-1} className={styles.askTitle}>
                ¿Qué te trae <em>por aquí?</em>
              </h1>
              <ul className={styles.askList}>
                {VISITORS.map((v) => (
                  <li key={v.type}>
                    <a
                      href={v.href}
                      className={styles.askOption}
                      data-analytics-name={`Selector - ${v.title}`}
                      onClick={() => captureEvent("visitor_type_chosen", { type: v.type })}
                    >
                      <span className={styles.askText}>
                        <strong>{v.title}</strong>
                        <span>{v.body}</span>
                      </span>
                      <span className={styles.askArrow} aria-hidden="true">→</span>
                    </a>
                  </li>
                ))}
              </ul>
              <button type="button" className={styles.askBack} onClick={() => setAsking(false)}>
                <span aria-hidden="true">←</span> Volver
              </button>
            </div>
            ) : (
            <div className={styles.heroBody}>
              <h1 className={styles.heroHeadline}>
                {headline.map((word, i) => (
                  <span
                    key={word}
                    className={styles.heroWord}
                    style={{ animationDelay: `${0.15 + i * 0.09}s` }}
                  >
                    {word}{" "}
                  </span>
                ))}
                <span
                  className={styles.heroWord}
                  style={{ animationDelay: `${0.15 + headline.length * 0.09}s` }}
                >
                  <em>{t("automation.", "automatización.")}</em>
                </span>
              </h1>
              <div ref={askRef} className={styles.heroCtas}>
                {locale === "es" ? (
                  <GlassButton material="tinted" size="lg" className={styles.heroCtaPrimary} onClick={() => setAsking(true)}>
                    ¿En qué te ayudo?
                  </GlassButton>
                ) : (
                  <GlassButton asChild material="tinted" size="lg" className={styles.heroCtaPrimary}>
                    <a href="#work" onClick={openWork}>See the work</a>
                  </GlassButton>
                )}
                <GlassButton asChild size="lg">
                  {locale === "es" ? (
                    <a href="#work" onClick={openWork}>Ver proyectos</a>
                  ) : (
                    <a href="mailto:mariocalvocst@gmail.com" data-analytics-name="Contactar por email - Hero CTA">
                      Get in touch
                    </a>
                  )}
                </GlassButton>
              </div>
              <p className={styles.heroSub}>
                {t("CRM & Lifecycle Consultant. Based in Spain.", "Consultor de CRM y automatización, en España.")}
                <span className={styles.heroSubMuted}>
                  {t(
                    "Currently working at The Knot Worldwide. Formerly at Fever and Magnific (Freepik).",
                    "Ahora en The Knot Worldwide. Antes en Fever y Magnific (Freepik)."
                  )}
                </span>
              </p>
              <span className={styles.heroScroll} aria-hidden="true">↓</span>
            </div>
            )}
          </div>
        </section>

        {/* ============ BRANDS ============ */}
        <section className={styles.brands} aria-labelledby="brands-title">
          <h2 id="brands-title" className={styles.brandsLabel}>{t("Brands I’ve worked with", "Marcas con las que he trabajado")}</h2>
          <ul className={styles.brandsList}>
            {BRANDS.map((b) => (
              <li key={b.name}>
                <span
                  role="img"
                  aria-label={b.name}
                  className={styles.brand}
                  style={{ "--logo": `url(${b.src})`, "--ratio": b.ratio, "--h": `${b.h}px` } as React.CSSProperties}
                />
              </li>
            ))}
          </ul>
        </section>

        {/* ============ ABOUT ============ */}
        <section className={styles.about} aria-labelledby="about-title">
          <figure className={styles.aboutPhoto}>
            <img src="/mario-portrait-bw.jpg" alt={t("Mario Calvo, sitting on a chair", "Mario Calvo, sentado en una silla")} width={1200} height={1200} loading="lazy" />
            <figcaption className={styles.aboutPhotoTag}>
              <span className={styles.aboutDot} aria-hidden="true" />
              {t("Based in Spain", "En España")}
            </figcaption>
          </figure>
          <div className={styles.aboutText}>
            <p className={styles.aboutLabel}>{t("About", "Sobre mí")}</p>
            <h2 id="about-title" className={styles.aboutTitle}>
              {t(
                <>Hi, I&rsquo;m Mario. I design <em>the moment users decide.</em></>,
                <>Hola, soy Mario. Diseño <em>el momento en que el usuario decide.</em></>
              )}
            </h2>
            <p className={styles.aboutBody}>
              {t(
                "Lifecycle and CRM across email, push and in-app: designed in Salesforce Marketing Cloud and Braze, segmented with SQL and rolled out across markets. I trained in Law before moving into marketing and automation, and I tie every campaign back to a business outcome.",
                "CRM y lifecycle por email, push e in-app: diseñado en Salesforce Marketing Cloud y Braze, segmentado con SQL y desplegado en varios mercados. Estudié Derecho antes de pasarme al marketing y la automatización, y relaciono cada campaña con un resultado de negocio."
              )}
            </p>
            <ul className={styles.aboutFacts}>
              <li><span>{t("Now", "Ahora")}</span>The Knot Worldwide</li>
              <li><span>{t("Before", "Antes")}</span>Fever, Magnific (Freepik)</li>
              <li><span>{t("Stack", "Herramientas")}</span>SFMC, Braze, SQL</li>
            </ul>
            <a href={href("/info")} className={styles.aboutMore}>
              {t("More about me", "Más sobre mí")} <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        {/* ============ WORK ============ */}
        {workOpen ? (
          <section id="work" className={styles.work}>
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </section>
        ) : (
          <section className={styles.workGate} aria-labelledby="work-gate-title">
            <header className={styles.workGateHead}>
              <div className={styles.workGateHeadLeft}>
                <p className={styles.aboutLabel}>{t("Case studies", "Casos")} · {String(projects.length).padStart(2, "0")}</p>
                <h2 id="work-gate-title" className={styles.workGateTitle}>
                  {t(<>What I <em>do.</em></>, <>Lo que <em>hago.</em></>)}
                </h2>
              </div>
              <p className={styles.workGateLede}>
                {t(
                  "Lifecycle, transactional, in-product and AI work. Open one, or see them all in full.",
                  "Lifecycle, transaccional, in-product e IA. Abre uno o míralos todos completos."
                )}
              </p>
            </header>
            {/* The index is always there, so scrolling past the button still shows the work. */}
            <ol className={styles.workIndex}>
              {projects.map((p) => (
                <li key={p.slug}>
                  <a
                    className={styles.workRow}
                    href={href(`/${p.slug}`)}
                    onClick={() =>
                      captureEvent("project_opened", {
                        project_slug: p.slug,
                        project_title: p.title,
                        from: "index",
                      })
                    }
                  >
                    <span className={styles.workRowNum}>{p.num}</span>
                    {p.brand?.icon ? (
                      <img className={styles.workRowIcon} src={p.brand.icon} alt="" width={32} height={32} loading="lazy" />
                    ) : (
                      <span className={styles.workRowIcon} aria-hidden="true" />
                    )}
                    <span className={styles.workRowTitle}>{p.title}</span>
                    <span className={styles.workRowMeta}>{p.company}</span>
                    <span className={styles.workRowYear}>{p.year}</span>
                    <span className={styles.workRowArrow} aria-hidden="true">→</span>
                    <img className={styles.workRowThumb} src={p.thumb} alt="" loading="lazy" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
            <GlassButton asChild material="tinted" size="lg" className={styles.heroCtaPrimary}>
              <a href="#work" onClick={openWork}>{t("See the work in full", "Ver los proyectos completos")}</a>
            </GlassButton>
          </section>
        )}

        {/* ============ THINGS I BUILD ============ */}
        <p className={styles.dayJob} aria-hidden="true">{t("Outside the day job", "Fuera del trabajo")}</p>
        <Builds />

        {/* ============ FOOTER ============ */}
        <footer id="info" className={styles.footer}>
          <div className={styles.footerTop}>
            <span>&nbsp;</span>
            <div className={styles.footerLinks}>
              <a href="mailto:mariocalvocst@gmail.com" data-analytics-name="Contactar por email - Footer">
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

function ProjectCard({ project }: { project: ProjectDetail }) {
  const href = useHref();
  if (project.visualKind === "lifecycle" && project.phases) {
    return <LifecycleProjectCard project={project} />;
  }

  // Regular card with mockups
  const mockups =
    project.gallery && project.gallery.length > 0
      ? project.gallery.slice(0, 3)
      : [{ src: project.thumb, alt: project.title, dark: project.thumbDark }];

  const handlePointerMove = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    // Tilt: map cursor offset from center to a few degrees
    el.style.setProperty("--tiltY", `${(px - 0.5) * 8}deg`);
    el.style.setProperty("--tiltX", `${(0.5 - py) * 6}deg`);
  };

  const handlePointerLeave = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--tiltX", "0deg");
    el.style.setProperty("--tiltY", "0deg");
  };

  return (
    <a
      className={`${styles.project} ${styles.reveal}`}
      href={href(`/${project.slug}`)}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onClick={() =>
        captureEvent("project_opened", {
          project_slug: project.slug,
          project_title: project.title,
        })
      }
    >
      <div className={styles.projectGlow} aria-hidden="true" />
      <div className={styles.projectHead}>
        <div className={styles.projectTitleBlock}>
          <h3 className={styles.projectTitle}>{project.title}</h3>
          <p className={styles.projectMeta}>
            <strong>
              {project.company}, {project.year}
            </strong>{" "}
            — {project.shortDesc}
          </p>
        </div>
        <span className={styles.projectArrow} aria-hidden="true">
          →
        </span>
      </div>
      <div className={styles.projectMockup} data-count={mockups.length}>
        {mockups.map((m, i) => (
          <div
            key={`${m.src}-${i}`}
            className={`${styles.emailFrame} ${m.dark ? styles.emailFrameDark : ""}`}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className={styles.emailFrameHeader}>
              <span className={`${styles.emailDot} ${styles.emailDotR}`} />
              <span className={`${styles.emailDot} ${styles.emailDotY}`} />
              <span className={`${styles.emailDot} ${styles.emailDotG}`} />
              <span className={styles.emailMeta}>
                {project.company} · {project.year}
              </span>
            </div>
            <img
              src={m.src}
              alt={m.alt}
              className={styles.emailImg}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </a>
  );
}

function LifecycleProjectCard({ project }: { project: ProjectDetail }) {
  const href = useHref();
  const t = useT();
  const ref = useRef<HTMLAnchorElement>(null);
  const progressRef = useRef(0);
  const [progress, setProgressState] = useState(0);

  const setProgress = useCallback((updater: (p: number) => number) => {
    const next = Math.max(0, Math.min(1, updater(progressRef.current)));
    if (next !== progressRef.current) {
      progressRef.current = next;
      setProgressState(next);
    }
  }, []);

  useEffect(() => {
    const card = ref.current;
    if (!card) return;

    /* Progress comes from scroll position, not from hijacked events.
       The card is taller than the viewport and its inner panel is sticky, so scrolling
       scrubs through the phases while the page keeps moving normally. The previous version
       called preventDefault on wheel, touchstart and touchmove — which is what made this
       fight the user on a phone, and would now block the document scroll outright. */
    let raf = 0;
    const compute = () => {
      raf = 0;
      const r = card.getBoundingClientRect();
      const scrubbable = r.height - window.innerHeight;
      if (scrubbable <= 0) {
        // Card fits the viewport (small screens): show the phases without scrubbing.
        setProgress(() => 0);
        return;
      }
      setProgress(() => -r.top / scrubbable);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [setProgress]);

  const phases = project.phases!;
  const N = phases.length;
  const currentIdx = Math.min(N - 1, Math.floor(progress * N));
  const phase = phases[currentIdx];

  return (
    <a
      ref={ref}
      className={`${styles.project} ${styles.projectLifecycle} ${styles.reveal}`}
      href={href(`/${project.slug}`)}
      style={{ "--phases": N } as React.CSSProperties}
      onClick={() =>
        captureEvent("project_opened", {
          project_slug: project.slug,
          project_title: project.title,
        })
      }
    >
      <div className={`${styles.lifecycleSticky} spotlight`} style={{ "--spot-size": "520px" } as React.CSSProperties} {...spotlight}>
        <div className={styles.projectHead}>
          <div className={styles.projectTitleBlock}>
            <h3 className={styles.projectTitle}>{project.title}</h3>
            <p className={styles.projectMeta}>
              <strong>
                {project.company}, {project.year}
              </strong>{" "}
              — {project.shortDesc}
            </p>
          </div>
          <span className={styles.projectArrow} aria-hidden="true">
            →
          </span>
        </div>
        <div className={styles.lifeScroll}>
          {project.flowLabel && (
            <span className={styles.lifeScrollFlow}>{project.flowLabel}</span>
          )}
          <div className={styles.lifeScrollHeader} key={currentIdx}>
            <span className={styles.lifeScrollNum}>
              {t("Phase", "Fase")} {phase.num} {t("of", "de")} {String(N).padStart(2, "0")}
            </span>
            <h4 className={styles.lifeScrollTitle}>{phase.title}</h4>
            <p className={styles.lifeScrollDesc}>{phase.desc}</p>
          </div>

          <PhaseRow
            key={`row-${currentIdx}`}
            phase={phase}
            brand={project.brand}
            className={styles.lifeScrollRow}
          />

          <div className={styles.lifeScrollTimeline}>
            <div className={styles.lifeScrollTrack}>
              <div
                className={styles.lifeScrollFill}
                style={{ width: `${progress * 100}%` }}
              />
              {phases.map((p, i) => {
                const pos = ((i + 0.5) / N) * 100;
                const isActive = progress >= (i + 0.5) / N;
                return (
                  <div
                    key={p.num}
                    className={`${styles.lifeScrollPoint} ${
                      isActive ? styles.lifeScrollPointActive : ""
                    }`}
                    style={{ left: `${pos}%` }}
                    aria-hidden="true"
                  >
                    <span className={styles.lifeScrollPointDot} />
                  </div>
                );
              })}
            </div>
            <div className={styles.lifeScrollLabels}>
              {phases.map((p, i) => {
                const pos = ((i + 0.5) / N) * 100;
                const isActive = progress >= (i + 0.5) / N;
                return (
                  <div
                    key={p.num}
                    className={`${styles.lifeScrollLabel} ${
                      isActive ? styles.lifeScrollLabelActive : ""
                    }`}
                    style={{ left: `${pos}%` }}
                  >
                    <span className={styles.lifeScrollLabelNum}>{p.num}</span>
                    <span className={styles.lifeScrollLabelName}>{p.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </a>
  );
}

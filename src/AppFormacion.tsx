/* /es/formacion: Mario as a teacher, for universities, schools and training centres. The page the
   teaching applications link to. */
import { useEffect, type CSSProperties } from "react";
import styles from "./AppAudit.module.css";
import { resourcesFor } from "./content";
import { formacion } from "./servicios";

const MAIL = "mailto:mariocalvocst@gmail.com?subject=Clases%20de%20CRM%20y%20automatizaci%C3%B3n";

export default function AppFormacion() {
  useEffect(() => {
    document.title = `${formacion.title} — Mario Calvo`;
  }, []);

  return (
    <div className={styles.page} style={{ "--audit": "#f2b45a" } as CSSProperties}>
      <nav className={styles.nav}>
        <a href="/es" className={styles.identity}>
          <span className={styles.name}>Mario Calvo</span>
          <span className={styles.role}>CRM y automatización</span>
        </a>
        <a href={MAIL} className={styles.navCta} data-analytics-name="Contactar por email - Formación nav">Escríbeme</a>
      </nav>

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>Para escuelas y universidades</p>
            <h1 className={styles.title}>
              CRM, automatización e IA, <em>con casos reales.</em>
            </h1>
            <p className={styles.lede}>
              Lo que propongo enseñar es lo que hago cada día. He diseñado las comunicaciones de una
              plataforma con más de 30 millones de usuarios y he lanzado mis propios productos con
              IA. Quiero llevar esa práctica al aula, online o presencial.
            </p>
            <div className={styles.ctas}>
              <a href={MAIL} className={styles.primary} data-analytics-name="Contactar por email - Formación hero">Hablemos de una clase</a>
              <a href="#temas" className={styles.secondary}>Ver temas</a>
            </div>
          </div>
          <img
            className={styles.portrait}
            src="/mario-portrait-bw.jpg"
            alt="Mario Calvo, sentado en una silla"
            width={1200}
            height={1200}
          />
        </section>

        <ul className={styles.numbers} aria-label="Experiencia en cifras">
          {formacion.numbers.map((n) => (
            <li key={n.label}>
              <strong>{n.value}</strong>
              <span>{n.label}</span>
            </li>
          ))}
        </ul>

        <section id="temas" className={styles.section}>
          <header className={styles.head}>
            <p className={styles.label}>Qué puedo enseñar</p>
            <h2 className={styles.h2}>
              Lo que uso <em>en el trabajo.</em>
            </h2>
          </header>
          <ul className={styles.getGrid}>
            {formacion.topics.map((g) => (
              <li key={g.title} className={styles.getCard}>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.split}>
          <header className={styles.head}>
            <p className={styles.label}>Formatos</p>
            <h2 className={styles.h2}>
              De una sesión <em>a un módulo entero.</em>
            </h2>
          </header>
          <ul className={styles.list}>
            {formacion.formats.map((s) => (
              <li key={s.title} className={`${styles.step} ${styles.stepPlain}`}>
                <div>
                  <strong>{s.title}</strong>
                  <span>{s.body}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.split}>
          <header className={styles.head}>
            <p className={styles.label}>Cómo explico</p>
            <h2 className={styles.h2}>
              Materiales que ya <em>puedes leer.</em>
            </h2>
          </header>
          <ul className={styles.list}>
            {resourcesFor("es").map((r) => (
              <li key={r.slug}>
                <a href={`/es/resources/${r.slug}`} className={`${styles.proofRow} ${styles.proofPlain}`}>
                  <span className={styles.proofText}>
                    <strong>{r.title}</strong>
                    <span>{r.category}</span>
                  </span>
                  <span className={styles.arrow} aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.sprint}>
          <div className={styles.sprintHead}>
            <p className={styles.label}>Quién soy</p>
            <h2 className={styles.sprintName}>Mario Calvo</h2>
            <p className={styles.sprintAfter}>
              Compaginaría las clases con mi trabajo, así que lo que mejor me encaja son las tardes, los
              fines de semana y el formato online.
            </p>
            <div className={styles.ctas}>
              <a href={MAIL} className={styles.primary} data-analytics-name="Contactar por email - Formación final">Escríbeme</a>
              <a
                href="https://www.linkedin.com/in/mariocalvocastillo/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondary}
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
          <ul className={styles.sprintItems}>
            <li>Global CRM Automation Manager en The Knot Worldwide; antes, en Fever y Magnific (Freepik)</li>
            <li>Creador de Remite, Monkway y Phoodie, y cofundador de Sprintia</li>
            <li>MBA + Digital Marketing, ThePowerMBA</li>
            <li>Grado y máster en Derecho, Universidad de Córdoba</li>
            <li>Español nativo e inglés C1</li>
          </ul>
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

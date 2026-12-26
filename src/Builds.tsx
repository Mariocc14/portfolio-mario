import type { ComponentType } from "react";
import styles from "./Builds.module.css";
import { captureEvent } from "./posthog";
import { useLocale, useT } from "./i18n";
import RemiteDemo from "./builds/RemiteDemo";
import SprintiaDemo from "./builds/SprintiaDemo";
import MonkwayDemo from "./builds/MonkwayDemo";
import PhoodieShots from "./builds/PhoodieShots";

type Build = {
  name: string;
  kind: string;
  what: string;
  // What it shows about the CRM and automation work, the reason it sits in this portfolio.
  angle: string;
  // One line on what to do in the demo.
  tryIt: string;
  href: string;
  linkLabel: string;
  Demo: ComponentType;
  tint: string;
  // The product's own app icon, from its repo.
  logo: string;
  es: { kind: string; what: string; angle: string; tryIt: string; linkLabel?: string };
};

// Each demo is built from the product's own code: see the header of each file in ./builds.
const BUILDS: Build[] = [
  {
    name: "Remite",
    kind: "AI email builder",
    what: "Paste a brief, get the campaign in your brand, ready for Klaviyo, Braze, Iterable, Salesforce or Brevo.",
    angle: "The CRM workflow as a product: one email, exported in each platform's own syntax.",
    tryIt: "Switch platforms, watch the tags change.",
    href: "https://www.remite.app/",
    linkLabel: "remite.app",
    Demo: RemiteDemo,
    tint: "#8fb1ff",
    logo: "/builds/logos/remite.svg",
    es: {
      kind: "Emails con IA",
      what: "Pega un brief y obtén la campaña con tu marca, lista para Klaviyo, Braze, Iterable, Salesforce o Brevo.",
      angle: "El trabajo de CRM hecho producto: un email, exportado con la sintaxis de cada plataforma.",
      tryIt: "cambia de plataforma y mira cómo cambian las etiquetas.",
    },
  },
  {
    name: "Sprintia",
    kind: "AI voice assistant",
    what: "Answers every call, books and moves appointments in Google Calendar, and keeps the agenda clean.",
    angle: "Automation end to end: a voice agent calling calendar tools, with a CMS and a client portal.",
    tryIt: "Call Ana live. Uses your mic.",
    href: "https://web-production-98b02b.up.railway.app/asistente-de-voz",
    linkLabel: "Sprintia's site",
    Demo: SprintiaDemo,
    tint: "#8fa0ff",
    logo: "/builds/logos/sprintia.svg",
    es: {
      kind: "Asistente de voz con IA",
      what: "Contesta todas las llamadas, reserva y mueve citas en Google Calendar y mantiene la agenda al día.",
      angle: "Automatización de principio a fin: un agente de voz conectado al calendario, con CMS y portal de cliente.",
      tryIt: "llama a Ana en directo. Usa tu micrófono.",
      linkLabel: "Web de Sprintia",
    },
  },
  {
    name: "Monkway",
    kind: "Habit tracker · iOS, Android",
    what: "Habits, streaks and daily progress, with paths that build routines step by step.",
    angle: "My own lifecycle lab: onboarding, streaks and a Pro paywall I design and measure myself.",
    tryIt: "Tick a habit, watch the streak move.",
    href: "https://monkway.app",
    linkLabel: "monkway.app",
    Demo: MonkwayDemo,
    tint: "#6fd8a0",
    logo: "/builds/logos/monkway.png",
    es: {
      kind: "Hábitos · iOS, Android",
      what: "Hábitos, rachas y progreso diario, con caminos que construyen rutinas paso a paso.",
      angle: "Mi propio laboratorio de lifecycle: onboarding, rachas y un plan Pro que diseño y mido yo.",
      tryIt: "marca un hábito y mira cómo sube la racha.",
    },
  },
  {
    name: "Phoodie",
    kind: "Food diary · iOS",
    what: "Finds the food photos in your camera roll, groups them by outing and saves the places you love, city by city.",
    angle: "Activation built in: the camera roll writes the first entries, so day one is never empty.",
    tryIt: "Scroll through the App Store screenshots.",
    href: "https://phoodie.app",
    linkLabel: "phoodie.app",
    Demo: PhoodieShots,
    tint: "#cdb2fb",
    logo: "/builds/logos/phoodie.png",
    es: {
      kind: "Diario de comidas · iOS",
      what: "Encuentra las fotos de comida de tu carrete, las agrupa por salida y guarda los sitios que te gustan, ciudad por ciudad.",
      angle: "La activación viene de serie: el carrete escribe las primeras entradas, así que el primer día nunca está vacío.",
      tryIt: "desliza por las capturas de la App Store.",
    },
  },
];

export default function Builds() {
  const locale = useLocale();
  const t = useT();
  return (
    <section className={styles.builds} aria-labelledby="builds-title">
      <header className={styles.head}>
        <div className={styles.headLeft}>
          <p className={styles.label}>{t("Side projects", "Proyectos propios")} · {String(BUILDS.length).padStart(2, "0")}</p>
          <h2 id="builds-title" className={styles.title}>
            {t(<>Things I <em>build.</em></>, <>Lo que <em>construyo.</em></>)}
          </h2>
        </div>
        <p className={styles.lede}>
          {t(
            "Products I design and ship on my own. Where I try automation and lifecycle ideas before they reach work. Every card runs a real piece of it.",
            "Productos que diseño y lanzo por mi cuenta. Aquí pruebo ideas de automatización y lifecycle antes de llevarlas al trabajo. Cada tarjeta es una parte real que puedes usar."
          )}
        </p>
      </header>

      <div className={styles.grid}>
        {BUILDS.map(({ Demo, es, ...en }) => ({ Demo, ...en, ...(locale === "es" ? es : {}) })).map(({ Demo, ...b }, i) => (
          <article key={b.name} className={styles.card} style={{ "--tint": b.tint } as React.CSSProperties}>
            <div className={styles.body}>
              <div className={styles.nameRow}>
                <img className={styles.logo} src={b.logo} alt="" width={40} height={40} loading="lazy" />
                <div className={styles.nameText}>
                  <h3 className={styles.name}>{b.name}</h3>
                  <span className={styles.kind}>{b.kind}</span>
                </div>
                <span className={styles.index} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className={styles.what}>{b.what}</p>
              <p className={styles.angle}>{b.angle}</p>
              <div className={styles.foot}>
                <p className={styles.try}>{t("Try it", "Pruébalo")}: {b.tryIt}</p>
                <a
                  className={styles.link}
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => captureEvent("build_opened", { build: b.name })}
                >
                  {b.linkLabel} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className={styles.media}>
              <Demo />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

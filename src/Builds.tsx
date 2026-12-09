import styles from "./Builds.module.css";
import { captureEvent } from "./posthog";

type Build = {
  name: string;
  kind: string;
  what: string;
  // What it shows about the CRM and automation work, the reason it sits in this portfolio.
  angle: string;
  href: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
  // "cover" fills the frame; "contain" shows the whole image on `backdrop`; "phone" shows
  // a portrait screen whole on a tinted backdrop.
  fit: "cover" | "contain" | "phone";
  backdrop?: string;
  position?: string;
  tint: string;
};

const BUILDS: Build[] = [
  {
    name: "Remite",
    kind: "AI email builder",
    what: "Paste a brief, get the campaign in your brand, ready for Klaviyo, Braze, Iterable or Salesforce.",
    angle: "Subject lines, preheader, segment and Liquid variables in one pass: the CRM workflow, as a product.",
    href: "https://www.remite.app/",
    linkLabel: "remite.app",
    image: "/builds/remite.jpg",
    imageAlt: "Remite editor: a brief on the left, the welcome email in a phone preview, subject lines and export on the right",
    fit: "cover",
    position: "50% 0%",
    tint: "#2f6bff",
  },
  {
    name: "Sprintia",
    kind: "AI voice assistant",
    what: "Answers every call, books and moves appointments in Google Calendar, and keeps the agenda clean.",
    angle: "Automation end to end: a voice agent on ElevenLabs, calendar tools, a CMS and a client portal.",
    href: "https://web-production-98b02b.up.railway.app/asistente-de-voz",
    linkLabel: "Sprintia assistant",
    image: "/builds/sprintia.jpg",
    imageAlt: "Sprintia assistant page: a phone mid-call confirming an appointment",
    fit: "cover",
    position: "70% 30%",
    tint: "#5b5bf0",
  },
  {
    name: "Monkway",
    kind: "Habit tracker, iOS and Android",
    what: "Habits, streaks and daily progress, with paths that build routines step by step.",
    angle: "My own lifecycle lab: onboarding, streaks and a Pro paywall I design and measure myself.",
    href: "https://monkway.app",
    linkLabel: "monkway.app",
    image: "/builds/monkway.jpg",
    imageAlt: "Monkway Today screen: 75% progress and four habits with streaks",
    fit: "phone",
    tint: "#19c37d",
  },
  {
    name: "Phoodie",
    kind: "Food diary, iOS",
    what: "Finds the food photos in your camera roll, groups them by outing and saves the places you love, city by city.",
    angle: "Activation built in: the camera roll writes the first entries, so day one is never empty.",
    href: "https://phoodie.app",
    linkLabel: "phoodie.app",
    image: "/builds/phoodie.jpg",
    imageAlt: "Phoodie: three phone screens with places in Córdoba, a restaurant page and the city notebook",
    fit: "contain",
    backdrop: "#ffffff",
    tint: "#b98cf5",
  },
];

export default function Builds() {
  return (
    <section className={styles.builds} aria-labelledby="builds-title">
      <header className={styles.head}>
        <p className={styles.label}>Side projects</p>
        <h2 id="builds-title" className={styles.title}>Things I build.</h2>
        <p className={styles.lede}>
          Products I design and ship on my own: the place where I try the automation and
          lifecycle ideas before they reach work.
        </p>
      </header>

      <div className={styles.grid}>
        {BUILDS.map((b) => (
          <a
            key={b.name}
            href={b.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.card}
            style={{ "--tint": b.tint } as React.CSSProperties}
            onClick={() => captureEvent("build_opened", { build: b.name })}
          >
            <div
              className={`${styles.media} ${b.fit === "phone" ? styles.mediaPhone : ""} ${b.fit === "contain" ? styles.mediaContain : ""}`}
              style={b.backdrop ? { background: b.backdrop } : undefined}
            >
              <img
                src={b.image}
                alt={b.imageAlt}
                loading="lazy"
                style={b.position ? { objectPosition: b.position } : undefined}
              />
            </div>
            <div className={styles.body}>
              <div className={styles.nameRow}>
                <h3 className={styles.name}>{b.name}</h3>
                <span className={styles.kind}>{b.kind}</span>
              </div>
              <p className={styles.what}>{b.what}</p>
              <p className={styles.angle}>{b.angle}</p>
              <span className={styles.link}>
                {b.linkLabel} <span aria-hidden="true">↗</span>
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

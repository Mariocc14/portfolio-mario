import type { ComponentType } from "react";
import styles from "./Builds.module.css";
import { captureEvent } from "./posthog";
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
  },
];

export default function Builds() {
  return (
    <section className={styles.builds} aria-labelledby="builds-title">
      <header className={styles.head}>
        <div className={styles.headLeft}>
          <p className={styles.label}>Side projects · {String(BUILDS.length).padStart(2, "0")}</p>
          <h2 id="builds-title" className={styles.title}>
            Things I <em>build.</em>
          </h2>
        </div>
        <p className={styles.lede}>
          Products I design and ship on my own. Where I try automation and lifecycle ideas
          before they reach work. Every card runs a real piece of it.
        </p>
      </header>

      <div className={styles.grid}>
        {BUILDS.map(({ Demo, ...b }, i) => (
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
                <p className={styles.try}>Try it: {b.tryIt}</p>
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

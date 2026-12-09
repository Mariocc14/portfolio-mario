import type { ComponentType } from "react";
import styles from "./Builds.module.css";
import { captureEvent } from "./posthog";
import RemiteDemo from "./builds/RemiteDemo";
import SprintiaDemo from "./builds/SprintiaDemo";
import MonkwayDemo from "./builds/MonkwayDemo";
import PhoodieDemo from "./builds/PhoodieDemo";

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
};

// Each demo is built from the product's own code: see the header of each file in ./builds.
const BUILDS: Build[] = [
  {
    name: "Remite",
    kind: "AI email builder",
    what: "Paste a brief, get the campaign in your brand, ready for Klaviyo, Braze, Iterable, Salesforce or Brevo.",
    angle: "The CRM workflow as a product: one email, exported in each platform's own syntax.",
    tryIt: "Switch platforms and watch the personalisation tags change.",
    href: "https://www.remite.app/",
    linkLabel: "remite.app",
    Demo: RemiteDemo,
    tint: "#2f6bff",
  },
  {
    name: "Sprintia",
    kind: "AI voice assistant",
    what: "Answers every call, books and moves appointments in Google Calendar, and keeps the agenda clean.",
    angle: "Automation end to end: a voice agent on ElevenLabs calling calendar tools, with a CMS and a client portal.",
    tryIt: "Open Actions to see the tools the agent calls in each moment.",
    href: "https://web-production-98b02b.up.railway.app/asistente-de-voz#probar",
    linkLabel: "Talk to the live agent",
    Demo: SprintiaDemo,
    tint: "#2d4cff",
  },
  {
    name: "Monkway",
    kind: "Habit tracker, iOS and Android",
    what: "Habits, streaks and daily progress, with paths that build routines step by step.",
    angle: "My own lifecycle lab: onboarding, streaks and a Pro paywall I design and measure myself.",
    tryIt: "Tick the habits off and watch the day and the streaks move.",
    href: "https://monkway.app",
    linkLabel: "monkway.app",
    Demo: MonkwayDemo,
    tint: "#31ab6a",
  },
  {
    name: "Phoodie",
    kind: "Food diary, iOS",
    what: "Finds the food photos in your camera roll, groups them by outing and saves the places you love, city by city.",
    angle: "Activation built in: the camera roll writes the first entries, so day one is never empty.",
    tryIt: "Swipe the card right to save the outing, left to skip it.",
    href: "https://phoodie.app",
    linkLabel: "phoodie.app",
    Demo: PhoodieDemo,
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
          lifecycle ideas before they reach work. Each one below is a working piece of it.
        </p>
      </header>

      <div className={styles.grid}>
        {BUILDS.map(({ Demo, ...b }) => (
          <article key={b.name} className={styles.card} style={{ "--tint": b.tint } as React.CSSProperties}>
            <div className={styles.media}>
              <Demo />
            </div>
            <div className={styles.body}>
              <p className={styles.try}>
                <span aria-hidden="true">↑</span> {b.tryIt}
              </p>
              <div className={styles.nameRow}>
                <h3 className={styles.name}>{b.name}</h3>
                <span className={styles.kind}>{b.kind}</span>
              </div>
              <p className={styles.what}>{b.what}</p>
              <p className={styles.angle}>{b.angle}</p>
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
          </article>
        ))}
      </div>
    </section>
  );
}

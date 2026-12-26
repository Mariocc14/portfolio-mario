import styles from "./ChannelMockups.module.css";
import type { Phase, PhaseArtifact, ProjectDetail } from "./projects";
import { useT } from "./i18n";

type Brand = NonNullable<ProjectDetail["brand"]>;

const CHANNEL_LABEL: Record<PhaseArtifact["channel"], string> = {
  email: "Email",
  push: "Push",
  whatsapp: "WhatsApp",
  "in-app": "In-app",
  sms: "SMS",
};

/* Every phase's messages, drawn from the copy in projects.ts so each case shows its own
   channels in one visual language, instead of a fixed set of Fever screenshots. */
export default function ChannelMockups({
  phases,
  brand,
}: {
  phases: Phase[];
  brand?: Brand;
}) {
  const t = useT();
  const sender = brand ?? { name: "Brand" };
  return (
    <div className={styles.phases}>
      {phases
        .filter((p) => p.artifacts && p.artifacts.length > 0)
        .map((phase) => (
          <section key={phase.num} className={styles.phase} aria-label={`${t("Phase", "Fase")} ${phase.num}: ${phase.title}`}>
            <header className={styles.phaseHead}>
              <span className={styles.phaseNum}>{phase.num}</span>
              <h3 className={styles.phaseTitle}>{phase.title}</h3>
              <p className={styles.phaseDesc}>{phase.desc}</p>
            </header>
            <div className={styles.row}>
              {phase.artifacts!.map((a, i) => (
                <Mockup key={`${a.channel}-${i}`} artifact={a} brand={sender} />
              ))}
            </div>
          </section>
        ))}
    </div>
  );
}

/* One phase's messages on their own, for the home page's lifecycle cards. */
export function PhaseRow({ phase, brand, className }: { phase: Phase; brand?: Brand; className?: string }) {
  if (!phase.artifacts?.length) return null;
  const sender = brand ?? { name: "Brand" };
  return (
    <div className={`${styles.rowCompact} ${className ?? ""}`}>
      {phase.artifacts.map((a, i) => (
        <Mockup key={`${a.channel}-${i}`} artifact={a} brand={sender} />
      ))}
    </div>
  );
}

function Avatar({ brand, small }: { brand: Brand; small?: boolean }) {
  return (
    <span className={`${styles.avatar} ${small ? styles.avatarSmall : ""}`} aria-hidden="true">
      {brand.icon ? <img src={brand.icon} alt="" /> : brand.name.charAt(0)}
    </span>
  );
}

/* "Fever · 1h ago" → "1h ago": the part after the sender, which reads as time or context. */
function contextOf(meta?: string) {
  if (!meta) return "";
  const parts = meta.split(" · ");
  return parts.length > 1 ? parts.slice(1).join(" · ") : meta;
}

function Mockup({ artifact: a, brand: projectBrand }: { artifact: PhaseArtifact; brand: Brand }) {
  const t = useT();
  // The event's own sender when the message was branded as it, otherwise the project's.
  const brand = a.sender ?? projectBrand;
  const tag = <span className={styles.tag}>{CHANNEL_LABEL[a.channel]}</span>;
  const context = contextOf(a.meta);

  if (a.channel === "push") {
    return (
      <article className={`${styles.card} ${styles.push}`}>
        {tag}
        <div className={styles.pushTop}>
          <Avatar brand={brand} small />
          <span className={styles.pushApp}>{brand.name}</span>
          <span className={styles.pushTime}>{context}</span>
        </div>
        <p className={styles.title}>{a.title}</p>
        <p className={styles.body}>{a.body}</p>
      </article>
    );
  }

  if (a.channel === "whatsapp" || a.channel === "sms") {
    return (
      <article className={`${styles.card} ${styles.chat}`}>
        {tag}
        <div className={styles.chatHead}>
          <Avatar brand={brand} />
          <div className={styles.chatWho}>
            <span className={styles.chatName}>{brand.name}</span>
            <span className={styles.chatStatus}>{a.channel === "sms" ? t("Text message", "Mensaje de texto") : "WhatsApp Business"}</span>
          </div>
        </div>
        <div className={`${styles.bubble} ${a.channel === "whatsapp" ? styles.bubbleWa : ""}`}>
          {a.channel === "whatsapp" && <p className={styles.bubbleTitle}>{a.title}</p>}
          <p>{a.body}</p>
        </div>
      </article>
    );
  }

  if (a.channel === "in-app") {
    return (
      <article className={`${styles.card} ${styles.inapp}`}>
        {tag}
        <span className={styles.inappKicker}>{context}</span>
        <p className={styles.title}>{a.title}</p>
        <p className={styles.body}>{a.body}</p>
        {a.cta && <span className={styles.cta}>{a.cta}</span>}
      </article>
    );
  }

  // email
  return (
    <article className={`${styles.card} ${styles.email}`}>
      {tag}
      <div className={styles.emailFrom}>
        <Avatar brand={brand} />
        <div className={styles.emailWho}>
          <span className={styles.emailSender}>{brand.name}</span>
          <span className={styles.emailContext}>{context}</span>
        </div>
      </div>
      <p className={`${styles.title} ${styles.emailSubject}`}>{a.title}</p>
      <p className={styles.body}>{a.body}</p>
      {a.cta && <span className={styles.cta}>{a.cta}</span>}
    </article>
  );
}

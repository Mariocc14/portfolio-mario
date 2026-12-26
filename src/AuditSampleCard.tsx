/* Hero of the audit pages: on the left, what happened to a customer, in order, with the moment
   nobody answered; on the right, an iPhone with the message that was missing. A push on the lock
   screen for apps, an email open in Mail for the rest.
   The phone is drawn in HTML and CSS so its text stays sharp and each page can carry its own copy. */
import { useEffect, useState, type CSSProperties } from "react";
import s from "./AuditSampleCard.module.css";
import type { AuditSample, TrialRecap } from "./audits";
import { useT } from "./i18n";

/* iOS status bar glyphs: cellular, wifi, battery. */
function StatusIcons() {
  return (
    <span className={s.statusIcons} aria-hidden="true">
      <svg viewBox="0 0 18 12" width="17" height="11">
        <rect x="0" y="8" width="3" height="4" rx="1" />
        <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
        <rect x="10" y="3" width="3" height="9" rx="1" />
        <rect x="15" y="0" width="3" height="12" rx="1" />
      </svg>
      <svg viewBox="0 0 16 12" width="15" height="11">
        <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.2A10.2 10.2 0 0 0 8 .5 10.2 10.2 0 0 0 .8 3.4L2 4.6a8.5 8.5 0 0 1 6-2.4Z" />
        <path d="M8 5.6c1.4 0 2.6.5 3.6 1.4l1.2-1.2A6.8 6.8 0 0 0 8 3.9a6.8 6.8 0 0 0-4.8 1.9L4.4 7c1-.9 2.2-1.4 3.6-1.4Z" />
        <path d="M8 9c.5 0 1 .2 1.3.5L8 10.8 6.7 9.5C7 9.2 7.5 9 8 9Z" />
      </svg>
      <span className={s.battery}>
        <span />
      </span>
    </span>
  );
}

/* Seconds left on a held booking, counting down live once the page is in the browser. The first
   render matches the prerendered HTML, so hydration sees the same value. */
function useCountdown(from: number | undefined) {
  const [left, setLeft] = useState(from ?? 0);
  useEffect(() => {
    if (!from) return;
    const id = window.setInterval(() => setLeft((v) => (v <= 1 ? from : v - 1)), 1000);
    return () => window.clearInterval(id);
  }, [from]);
  return left;
}

function LockScreen({ fix }: { fix: Extract<AuditSample["fix"], { kind: "push" }> }) {
  return (
    <div className={s.lock}>
      <div className={s.statusBar}>
        <span />
        <StatusIcons />
      </div>
      <svg className={s.padlock} viewBox="0 0 12 16" aria-hidden="true">
        <path d="M3 6V4.5a3 3 0 0 1 6 0V6h.5A1.5 1.5 0 0 1 11 7.5v6A1.5 1.5 0 0 1 9.5 15h-7A1.5 1.5 0 0 1 1 13.5v-6A1.5 1.5 0 0 1 2.5 6H3Zm1.4 0h3.2V4.5a1.6 1.6 0 0 0-3.2 0V6Z" />
      </svg>
      <p className={s.lockDate}>Saturday 14 March</p>
      <p className={s.lockTime}>9:41</p>

      <div className={s.stack}>
        <div className={s.notif}>
          <span className={s.appIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </span>
          <span className={s.notifText}>
            <span className={s.notifMeta}>
              <b>{fix.brand}</b>
              <i>now</i>
            </span>
            <strong>{fix.title}</strong>
            <span>{fix.body}</span>
          </span>
          {fix.image && <img className={s.notifThumb} src={fix.image} alt="" width={180} height={180} />}
        </div>
        <span className={s.stackLayer} aria-hidden="true" />
        <span className={`${s.stackLayer} ${s.stackLayer2}`} aria-hidden="true" />
      </div>

      <div className={s.lockActions} aria-hidden="true">
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z" />
            <line x1="6" x2="18" y1="6" y2="6" />
            <line x1="12" x2="12" y1="12" y2="12" />
          </svg>
        </span>
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
            <circle cx="12" cy="13" r="3" />
          </svg>
        </span>
      </div>
    </div>
  );
}

type EmailFix = Extract<AuditSample["fix"], { kind: "email" }>;

/* A reply from a person: plain text, the way it would arrive. */
function Letter({ letter }: { letter: NonNullable<EmailFix["letter"]> }) {
  return (
    <div className={s.letter}>
      {letter.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <p>
        {letter.signature.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </p>
      <span className={s.attachment}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
        </svg>
        {letter.attachment}
      </span>
    </div>
  );
}

/* The email designed in the brand's own colours. */
function DesignedEmail({ fix }: { fix: EmailFix }) {
  const left = useCountdown(fix.countdown?.seconds);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <div className={`${s.email} ${fix.hero ? s.emailDark : s.emailLight}`}>
      <p className={s.emailBrand}>{fix.brand}</p>
      {fix.hero && (
        <div className={s.emailHero}>
          <img src={fix.hero.image} alt={fix.hero.alt} width={1200} height={678} />
          <span className={s.emailHeroText}>
            <small>{fix.hero.kicker}</small>
            <b>{fix.hero.name}</b>
          </span>
        </div>
      )}
      {fix.recap && <p className={s.emailKicker}>{fix.recap.kicker}</p>}
      <p className={s.emailTitle}>{fix.title}</p>

      {fix.countdown && (
        <div className={s.countdown} role="timer" aria-label={`${fix.countdown.label} ${mm} minutes ${ss} seconds`}>
          <span className={s.countLabel}>{fix.countdown.label}</span>
          <span className={s.countDigits}>
            <span>{mm}</span>
            <i>:</i>
            <span>{ss}</span>
          </span>
        </div>
      )}

      {fix.recap && <Recap recap={fix.recap} />}

      {fix.stub && (
        <div className={s.stub}>
          <span className={s.stubText}>
            <strong>{fix.stub.item}</strong>
            <span>{fix.stub.sub}</span>
          </span>
          <span className={s.stubPrice}>{fix.stub.price}</span>
        </div>
      )}

      {fix.cta && <span className={s.emailCta}>{fix.cta}</span>}
      {fix.note && <p className={s.emailNote}>{fix.note}</p>}
    </div>
  );
}

function MailScreen({ fix }: { fix: EmailFix }) {
  const t = useT();
  return (
    <div className={s.mail}>
      <div className={`${s.statusBar} ${s.statusDark}`}>
        <span>{fix.time ?? "9:41"}</span>
        <StatusIcons />
      </div>
      <div className={s.mailNav} aria-hidden="true">
        <span className={s.mailBack}>
          <svg viewBox="0 0 10 18" width="9" height="15">
            <path d="M8.5 1.5 1.5 9l7 7.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t("Inbox", "Entrada")}
        </span>
        <span className={s.mailArrows}>
          <svg viewBox="0 0 16 10" width="14" height="9"><path d="M1.5 8.5 8 2l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <svg viewBox="0 0 16 10" width="14" height="9"><path d="M1.5 1.5 8 8l6.5-6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      </div>
      <div className={s.mailHead}>
        <span className={s.avatar} aria-hidden="true">
          {fix.brand.charAt(0).toUpperCase()}
        </span>
        <span className={s.mailFrom}>
          <b>{fix.brand}</b>
          <span>{t("To", "Para")}: {fix.to ?? t("you", "ti")}</span>
        </span>
        <i>{fix.time ?? t("now", "ahora")}</i>
      </div>
      <p className={s.mailSubject}>{fix.subject}</p>

      {fix.letter ? <Letter letter={fix.letter} /> : <DesignedEmail fix={fix} />}
    </div>
  );
}

/* The trial so far, from the user's own activity: what they made, who they made it with, and
   what stops working when the trial runs out. */
function Recap({ recap }: { recap: TrialRecap }) {
  const done = recap.days.filter((d): d is number => d !== null);
  const max = Math.max(...done, 1);
  const today = done.length - 1;
  const left = recap.days.length - done.length;
  const names = recap.team.map((m) => m.name);
  return (
    <>
      <div className={s.chartCard}>
        <div className={s.chartHead}>
          <span className={s.chartTotal}>
            <b>{recap.total.value}</b>
            <span>{recap.total.label}</span>
          </span>
          <span className={s.chartLeft}>{left} days left</span>
        </div>
        <div className={s.chart} aria-hidden="true">
          {recap.days.map((d, i) => (
            <span
              key={i}
              className={d === null ? s.barNext : i === today ? s.barToday : s.bar}
              style={{ "--h": d === null ? 0.55 : d / max, "--d": i } as CSSProperties}
            />
          ))}
        </div>
        <div className={s.chartAxis} aria-hidden="true">
          <span>Day 1</span>
          <span style={{ gridColumn: today + 1 }}>Today</span>
          <span>Day {recap.days.length}</span>
        </div>
      </div>

      <ul className={s.stats}>
        {recap.stats.map((st) => (
          <li key={st.label}>
            <b>{st.value}</b>
            <span>{st.label}</span>
          </li>
        ))}
      </ul>

      <p className={s.team}>
        <span className={s.faces} aria-hidden="true">
          {recap.team.map((m) => (
            <span key={m.name} style={{ background: m.color }}>
              {m.initials}
            </span>
          ))}
        </span>
        <span>
          {names.slice(0, -1).map((n, i) => (
            <span key={n}>
              <b>{n}</b>
              {i < names.length - 2 ? ", " : " and "}
            </span>
          ))}
          <b>{names[names.length - 1]}</b> {recap.teamNote}
        </span>
      </p>

      <p className={s.deadline}>
        <svg viewBox="0 0 12 16" aria-hidden="true">
          <path d="M3 6V4.5a3 3 0 0 1 6 0V6h.5A1.5 1.5 0 0 1 11 7.5v6A1.5 1.5 0 0 1 9.5 15h-7A1.5 1.5 0 0 1 1 13.5v-6A1.5 1.5 0 0 1 2.5 6H3Zm1.4 0h3.2V4.5a1.6 1.6 0 0 0-3.2 0V6Z" />
        </svg>
        {recap.deadline}
      </p>
    </>
  );
}

export default function AuditSampleCard({ sample }: { sample: AuditSample }) {
  const { fix } = sample;
  const t = useT();
  return (
    <figure className={s.sc} aria-label={t("Example of an audit result", "Ejemplo del resultado de una revisión")}>
      <div className={s.report}>
        <figcaption className={s.head}>{t("Example", "Ejemplo")}: {sample.domain}</figcaption>
        <ol className={s.journey}>
          {sample.steps.map((st) => (
            <li key={st.name} className={s[st.state]}>
              <span className={s.stepName}>{st.name}</span>
              {st.state === "leak" ? (
                <strong className={s.leakBig}>{sample.leak}</strong>
              ) : (
                <span className={s.stepStatus}>{st.status}</span>
              )}
            </li>
          ))}
        </ol>
        <p className={s.fixLabel}>
          {fix.kind === "push"
            ? t("The push that was missing, already built.", "El aviso que faltaba, ya hecho.")
            : t("The email that was missing, already built.", "La respuesta que faltaba, un minuto después.")}
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 10h14M11.5 4.5 17 10l-5.5 5.5" />
          </svg>
        </p>
      </div>

      <div className={s.phone}>
        <div className={s.bezel}>
          <div className={`${s.screen} ${fix.kind === "push" ? s.screenLock : s.screenMail}`}>
            <span className={s.island} aria-hidden="true" />
            {fix.kind === "push" ? <LockScreen fix={fix} /> : <MailScreen fix={fix} />}
            <span className={s.homeBar} aria-hidden="true" />
          </div>
        </div>
      </div>
    </figure>
  );
}

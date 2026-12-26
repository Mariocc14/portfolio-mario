/* Hero of the audit pages: on the left, the user journey as the audit logs it, with the leak lit
   up; on the right, an iPhone showing the fix already built, as the user would get it. A push on
   the lock screen for apps, the rebuilt email open in Mail for events and SaaS.
   The phone is drawn in HTML and CSS so its text stays sharp and each page can carry its own copy.
   Journey icons are Lucide paths (ISC), inlined so the page pulls in no icon library. */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import s from "./AuditSampleCard.module.css";
import type { AuditSample, SampleIcon, TrialRecap } from "./audits";
import { useT } from "./i18n";

const PATHS: Record<SampleIcon, ReactNode> = {
  user: (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  eye: (
    <>
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  cart: (
    <>
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </>
  ),
  bag: (
    <>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </>
  ),
  bell: (
    <>
      <path d="M10.268 21a2 2 0 0 0 3.464 0" />
      <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
    </>
  ),
  ticket: (
    <>
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M13 5v2" />
      <path d="M13 17v2" />
      <path d="M13 11v2" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </>
  ),
  zap: (
    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
  ),
  card: (
    <>
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
};

function Icon({ name }: { name: SampleIcon }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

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
              {PATHS.bag}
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

function MailScreen({ fix }: { fix: Extract<AuditSample["fix"], { kind: "email" }> }) {
  const t = useT();
  const left = useCountdown(fix.countdown?.seconds);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <div className={s.mail}>
      <div className={`${s.statusBar} ${s.statusDark}`}>
        <span>9:41</span>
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
        <i>{t("now", "ahora")}</i>
      </div>
      <p className={s.mailSubject}>{fix.subject}</p>

      {/* The email itself, designed in the brand's colours. */}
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
            <span className={s.stubIcon}>
              <Icon name={fix.stub.icon} />
            </span>
            <span className={s.stubText}>
              <strong>{fix.stub.item}</strong>
              <span>{fix.stub.sub}</span>
            </span>
            <span className={s.stubPrice}>{fix.stub.price}</span>
          </div>
        )}

        <span className={s.emailCta}>
          {fix.cta}
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {fix.note && <p className={s.emailNote}>{fix.note}</p>}
      </div>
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
  const figRef = useRef<HTMLElement>(null);
  const leakIndex = sample.steps.findIndex((st) => st.state === "leak");

  // The phone leans a few degrees toward the pointer, like a product shot you can turn.
  useEffect(() => {
    const fig = figRef.current;
    if (!fig || window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      const r = fig.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        fig.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
        fig.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
      });
    };
    const onLeave = () => {
      fig.style.setProperty("--ry", "0deg");
      fig.style.setProperty("--rx", "0deg");
    };
    fig.addEventListener("pointermove", onMove);
    fig.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      fig.removeEventListener("pointermove", onMove);
      fig.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <figure ref={figRef} className={s.sc} aria-label={t("Example of an audit result", "Ejemplo del resultado de una revisión")}>
      <div className={s.report}>
        <figcaption className={s.head}>
          <span>{t("Audit", "Revisión")} · {sample.domain}</span>
          <span className={s.pill}>{sample.leaks} {t("leaks", "fallos")}</span>
        </figcaption>

        <ol className={s.journey}>
          {sample.steps.map((st, i) => (
            <li
              key={st.name}
              className={`${s.step} ${s[st.state]}`}
              style={{ "--i": i } as CSSProperties}
            >
              <span className={s.node}>
                <Icon name={st.icon} />
              </span>
              <span className={s.stepText}>
                <span className={s.stepName}>{st.name}</span>
                <span className={s.stepStatus}>{st.status}</span>
              </span>
              {i === leakIndex && (
                <span className={s.leakBox}>
                  <span className={s.leakLabel}>{sample.leak.label}</span>
                  <span className={s.leakBig}>{sample.leak.headline}</span>
                </span>
              )}
            </li>
          ))}
        </ol>

        <p className={s.fixLabel}>
          {t("Fix 01 · rebuilt in your brand", "Arreglo 01 · con tu marca")}
          <svg viewBox="0 0 40 16" aria-hidden="true">
            <path d="M1 8h36M31 2l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </p>
      </div>

      <div className={s.phoneWrap}>
        <div className={s.phone}>
          <div className={s.bezel}>
            <div className={`${s.screen} ${fix.kind === "push" ? s.screenLock : s.screenMail}`}>
              <span className={s.island} aria-hidden="true" />
              {fix.kind === "push" ? <LockScreen fix={fix} /> : <MailScreen fix={fix} />}
              <span className={s.homeBar} aria-hidden="true" />
              <span className={s.wake} aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className={s.phoneShadow} aria-hidden="true" />
      </div>
    </figure>
  );
}

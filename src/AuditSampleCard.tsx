/* Hero card of the audit pages: the journey with the leak lit up, then the fix already built.
   Icons are Lucide paths (ISC), inlined so the page pulls in no icon library. */
import type { ReactNode } from "react";
import s from "./AuditSampleCard.module.css";
import type { AuditSample, SampleIcon } from "./audits";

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

function Icon({ name, size }: { name: SampleIcon; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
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

export default function AuditSampleCard({ sample }: { sample: AuditSample }) {
  const { fix } = sample;
  // The leak box repeats the icon of the step where users are lost.
  const leakIcon = sample.steps.find((st) => st.state === "leak")?.icon ?? "cart";
  return (
    <figure className={s.sc} aria-label="Example of an audit result">
      <figcaption className={s.scHead}>
        <span>Audit · {sample.domain}</span>
        <span className={s.scPill}>{sample.leaks} leaks found</span>
      </figcaption>

      <ol className={s.scJourney}>
        {sample.steps.map((st) => (
          <li key={st.name} className={`${s.scStep} ${s[st.state]}`}>
            <span className={s.scNode}>
              <Icon name={st.icon} />
            </span>
            <span className={s.scName}>{st.name}</span>
            <span className={s.scStatus}>{st.status}</span>
          </li>
        ))}
      </ol>

      <div className={s.scLeak}>
        <span className={s.scLeakIcon}>
          <Icon name={leakIcon} />
        </span>
        <span className={s.scLeakText}>
          <span className={s.scLeakLabel}>{sample.leak.label}</span>
          <span className={s.scLeakBig}>{sample.leak.headline}</span>
        </span>
      </div>

      <p className={s.scFixLabel}>Fix 01 · rebuilt in your brand</p>

      <div className={s.scFix}>
        {fix.kind === "push" ? (
          <div className={s.scPush}>
            <span className={s.scAppIcon}>
              <Icon name="cart" />
            </span>
            <span className={s.scPushText}>
              <span className={s.scPushMeta}>
                <span>{fix.brand}</span>
                <span>now</span>
              </span>
              <strong>{fix.title}</strong>
              <span>{fix.body}</span>
            </span>
          </div>
        ) : (
          <div className={s.scMail}>
            <div className={s.scMailBar}>
              <span className={s.scDot} />
              <b>{fix.brand}</b>
              <i>now</i>
            </div>
            <div className={s.scMailBody}>
              <p className={s.scMailTitle}>{fix.title}</p>
              <span className={s.scTimer}>
                <Icon name="clock" size={12} />
                {fix.timer}
              </span>
              <div className={s.scItem}>
                <span className={s.scThumb}>
                  <Icon name={fix.itemIcon} />
                </span>
                <div>
                  <strong>{fix.item}</strong>
                  <span>{fix.itemSub}</span>
                </div>
                <span className={s.scPrice}>{fix.price}</span>
              </div>
              <span className={s.scCta}>{fix.cta}</span>
            </div>
          </div>
        )}
      </div>
    </figure>
  );
}

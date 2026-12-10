import { useEffect, useRef, useState } from "react";
import s from "./Demos.module.css";
import { captureEvent } from "../posthog";

// Sprintia's call screen, from its landing (project_deploy/app/templates/landing.html): the
// rotating "key moment" quotes with the English copy from landing_i18n.py, the waveform and
// the call timer. The Actions tab shows the server tools the voice agent calls for each
// moment, by their real endpoint names in eleven_tools.py.
const QUOTES = [
  {
    pre: "“I have Thursday at ",
    key: "6:30 PM",
    post: " free. Does that work?”",
    sub: "answering for Estudio Romeral",
    tools: [{ name: "consultar_disponibilidad", note: "Thu · 2 free slots" }],
  },
  {
    pre: "“Confirmed: Saturday at ",
    key: "11:15 AM",
    post: ", two hours with Daniel.”",
    sub: "booking haircut and color",
    tools: [
      { name: "consultar_disponibilidad", note: "Sat · Daniel free" },
      { name: "crear_reserva", note: "Sat 11:15 · 120 min" },
    ],
  },
  {
    pre: "“Marina, I moved your appointment to Friday at ",
    key: "5:00 PM",
    post: ".”",
    sub: "rescheduling an appointment",
    tools: [
      { name: "buscar_reserva_cliente", note: "Marina · Wed 12:00" },
      { name: "mover_reserva", note: "→ Fri 17:00" },
    ],
  },
  {
    pre: "“The first visit is 60 minutes and costs ",
    key: "90 EUR",
    post: ".”",
    sub: "answering pricing and policies",
    tools: [],
  },
];
const TABS = ["Transcript", "Actions", "Context"] as const;

// The live call: the same page Sprintia's landing opens in its "Talk to Ana" modal
// (/gemini-demo?embed=1). Ana runs on Gemini Live behind Sprintia's own server.
const LIVE_URL = "https://web-production-98b02b.up.railway.app/gemini-demo";
const LIVE_ORIGIN = new URL(LIVE_URL).origin;
const BARS = 38;

export default function SprintiaDemo() {
  const [idx, setIdx] = useState(0);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Transcript");
  const [secs, setSecs] = useState(134);
  const [fade, setFade] = useState(false);
  const wave = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);
  // The iframe's src while the call is open. Emptied on close, as the landing does,
  // so the microphone, the socket and the audio all stop.
  const [live, setLive] = useState<string | null>(null);

  const openLive = () => {
    const q = new URLSearchParams({ embed: "1", lang: "en", t: String(Date.now()) });
    setLive(`${LIVE_URL}?${q}`);
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    captureEvent("build_live_opened", { build: "Sprintia" });
  };
  const closeLive = () => dialog.current?.close();

  // Hanging up inside the demo asks the parent to close: postMessage 'sprintia-demo:close'.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin === LIVE_ORIGIN && e.data?.type === "sprintia-demo:close") dialog.current?.close();
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // The landing's loop: a new key moment every 4.2 s, faded in. Pauses while hovered.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      if (paused.current) return;
      setFade(true);
      window.setTimeout(() => {
        setIdx((i) => (i + 1) % QUOTES.length);
        setFade(false);
      }, 280);
    }, 4200);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const t = window.setInterval(() => setSecs((x) => (x + 1) % (60 * 99)), 1000);
    return () => window.clearInterval(t);
  }, []);

  // Waveform: 38 bars, tallest at the centre, breathing with the landing's sine noise.
  useEffect(() => {
    const el = wave.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bars = Array.from(el.children) as HTMLElement[];
    const t = window.setInterval(() => {
      bars.forEach((b, i) => {
        const noise = (Math.sin(Date.now() / 300 + i * 0.6) + 1) / 2;
        b.style.transform = `scaleY(${(0.55 + 0.55 * noise).toFixed(2)})`;
      });
    }, 90);
    return () => window.clearInterval(t);
  }, []);

  const q = QUOTES[idx];
  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");
  const centre = (BARS - 1) / 2;

  return (
    <div
      className={`${s.demo} ${s.sprintia}`}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className={s.spEyebrow}>
        <span className={s.spDot} aria-hidden="true" />
        On call · {mm}:{ss}
        <span className={s.spSteps} role="group" aria-label="Moments">
          {QUOTES.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Moment ${i + 1}`}
              aria-pressed={i === idx}
              onClick={() => setIdx(i)}
            />
          ))}
        </span>
      </div>

      <div className={`${s.spPanel} ${fade ? s.spFade : ""}`} aria-live="polite">
        {tab === "Transcript" && (
          <p className={s.spQuote}>
            {q.pre}
            <em>{q.key}</em>
            {q.post}
          </p>
        )}
        {tab === "Actions" && (
          <ul className={s.spTools}>
            {q.tools.map((t) => (
              <li key={t.name}>
                <span className={s.spTick} aria-hidden="true">✓</span>
                <code>{t.name}</code>
                <span>{t.note}</span>
              </li>
            ))}
            {q.tools.length > 0 ? (
              <li className={s.spCal}>Google Calendar · Estudio Romeral</li>
            ) : (
              <li className={s.spCal}>No tool call: answered from the business&rsquo;s prices and policies.</li>
            )}
          </ul>
        )}
        {tab === "Context" && (
          <dl className={s.spContext}>
            <div><dt>Business</dt><dd>Estudio Romeral · hair salon</dd></div>
            <div><dt>Agent</dt><dd>Voice on ElevenLabs, natural Spanish</dd></div>
            <div><dt>Reminders</dt><dd>24 h before + confirmation 2 h before</dd></div>
          </dl>
        )}
      </div>

      <div className={s.spAgent}>
        <span className={s.spMark} aria-hidden="true">
          <svg viewBox="0 0 22 22">
            <rect x="5.16" y="7.92" width="2.86" height="8.8" rx="1.43" fill="currentColor" />
            <rect x="9.57" y="4.4" width="2.86" height="14.08" rx="1.43" fill="currentColor" />
            <rect x="13.98" y="9.24" width="2.86" height="6.6" rx="1.43" fill="currentColor" />
            <circle cx="15.4" cy="4.84" r="1.87" fill="#2d4cff" />
          </svg>
        </span>
        <span className={s.spInfo}>
          <strong>Sprintia · agent</strong>
          <span>{q.sub}</span>
        </span>
        <div className={s.spWave} ref={wave} aria-hidden="true">
          {Array.from({ length: BARS }, (_, i) => {
            const h = Math.max(8, 56 - Math.abs(i - centre) * 1.7 + (i % 3) * 5);
            const hi = i === Math.round(centre) || i === Math.round(centre) + 6;
            return <span key={i} className={hi ? s.spHi : ""} style={{ height: `${(h / 56) * 100}%` }} />;
          })}
        </div>
      </div>

      <div className={s.spBottom}>
        <div className={s.spTabs} role="tablist" aria-label="Call view">
          {TABS.map((t) => (
            <button key={t} type="button" role="tab" aria-selected={t === tab} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>
        <button type="button" className={s.spCall} onClick={openLive}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor" />
          </svg>
          Call Ana
        </button>
      </div>

      <dialog
        ref={dialog}
        className={s.spLive}
        aria-label="Live call with Ana, Sprintia's voice assistant"
        onClose={() => {
          setLive(null);
          document.documentElement.style.overflow = "";
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLive();
        }}
      >
        <div className={s.spLiveCard}>
          {live && (
            <iframe src={live} title="Talk to Ana, live" allow="microphone; autoplay" />
          )}
          <button type="button" className={s.spLiveClose} aria-label="Hang up and close" onClick={closeLive}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </dialog>
    </div>
  );
}

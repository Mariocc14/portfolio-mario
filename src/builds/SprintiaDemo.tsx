import { useEffect, useRef, useState } from "react";
import s from "./Demos.module.css";
import { captureEvent } from "../posthog";
import { useLocale, useT } from "../i18n";

// Sprintia's call screen, from its landing (project_deploy/app/templates/landing.html): the
// rotating "key moment" quotes with the English copy from landing_i18n.py, the waveform and
// the call timer. The Actions tab shows the server tools the voice agent calls for each
// moment, by their real endpoint names in eleven_tools.py.
const QUOTES_EN = [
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
const QUOTES_ES: typeof QUOTES_EN = [
  {
    pre: "«Tengo libre el jueves a las ",
    key: "18:30",
    post: ", ¿le funciona?»",
    sub: "contestando por Estudio Romeral",
    tools: [{ name: "consultar_disponibilidad", note: "jue · 2 huecos libres" }],
  },
  {
    pre: "«Te confirmo: sábado a las ",
    key: "11:15",
    post: ", dos horas con Daniel.»",
    sub: "reservando para corte y color",
    tools: [
      { name: "consultar_disponibilidad", note: "sáb · Daniel libre" },
      { name: "crear_reserva", note: "sáb 11:15 · 120 min" },
    ],
  },
  {
    pre: "«Marina, te he movido tu cita al viernes a las ",
    key: "17:00",
    post: ".»",
    sub: "gestionando un cambio",
    tools: [
      { name: "buscar_reserva_cliente", note: "Marina · mié 12:00" },
      { name: "mover_reserva", note: "→ vie 17:00" },
    ],
  },
  {
    pre: "«La primera visita es de 60 minutos y cuesta ",
    key: "90 €",
    post: ".»",
    sub: "respondiendo precios y políticas",
    tools: [],
  },
];
const TABS = ["Transcript", "Actions", "Context"] as const;
const TAB_ES = { Transcript: "Llamada", Actions: "Acciones", Context: "Contexto" };

// The live call: the same page Sprintia's landing opens in its "Talk to Ana" modal
// (/gemini-demo?embed=1). Ana runs on Gemini Live behind Sprintia's own server.
const LIVE_URL = "https://web-production-98b02b.up.railway.app/gemini-demo";
const LIVE_ORIGIN = new URL(LIVE_URL).origin;
const BARS = 38;

export default function SprintiaDemo() {
  const locale = useLocale();
  const t = useT();
  const QUOTES = t(QUOTES_EN, QUOTES_ES);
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
    const q = new URLSearchParams({ embed: "1", lang: locale, t: String(Date.now()) });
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
    const timer = window.setInterval(() => {
      if (paused.current) return;
      setFade(true);
      window.setTimeout(() => {
        setIdx((i) => (i + 1) % QUOTES_EN.length);
        setFade(false);
      }, 280);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setSecs((x) => (x + 1) % (60 * 99)), 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Waveform: 38 bars, tallest at the centre, breathing with the landing's sine noise.
  useEffect(() => {
    const el = wave.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bars = Array.from(el.children) as HTMLElement[];
    const timer = window.setInterval(() => {
      bars.forEach((b, i) => {
        const noise = (Math.sin(Date.now() / 300 + i * 0.6) + 1) / 2;
        b.style.transform = `scaleY(${(0.55 + 0.55 * noise).toFixed(2)})`;
      });
    }, 90);
    return () => window.clearInterval(timer);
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
        {t("On call", "En llamada")} · {mm}:{ss}
        <span className={s.spSteps} role="group" aria-label={t("Moments", "Momentos")}>
          {QUOTES.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${t("Moment", "Momento")} ${i + 1}`}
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
            {q.tools.map((tool) => (
              <li key={tool.name}>
                <span className={s.spTick} aria-hidden="true">✓</span>
                <code>{tool.name}</code>
                <span>{tool.note}</span>
              </li>
            ))}
            {q.tools.length > 0 ? (
              <li className={s.spCal}>Google Calendar · Estudio Romeral</li>
            ) : (
              <li className={s.spCal}>{t("No tool call: answered from the business’s prices and policies.", "Sin acciones: responde con los precios y las políticas del negocio.")}</li>
            )}
          </ul>
        )}
        {tab === "Context" && (
          <dl className={s.spContext}>
            <div><dt>{t("Business", "Negocio")}</dt><dd>Estudio Romeral · {t("hair salon", "peluquería")}</dd></div>
            <div><dt>{t("Agent", "Agente")}</dt><dd>{t("Voice on ElevenLabs, natural Spanish", "Voz de ElevenLabs, español natural")}</dd></div>
            <div><dt>{t("Reminders", "Avisos")}</dt><dd>{t("24 h before + confirmation 2 h before", "24 h antes + confirmación 2 h antes")}</dd></div>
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
          <strong>{t("Sprintia · agent", "Sprintia · agente")}</strong>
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
        <div className={s.spTabs} role="tablist" aria-label={t("Call view", "Vista de la llamada")}>
          {TABS.map((name) => (
            <button key={name} type="button" role="tab" aria-selected={name === tab} onClick={() => setTab(name)}>
              {t(name, TAB_ES[name])}
            </button>
          ))}
        </div>
        <button type="button" className={s.spCall} onClick={openLive}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor" />
          </svg>
          {t("Call Ana", "Llamar a Ana")}
        </button>
      </div>

      <dialog
        ref={dialog}
        className={s.spLive}
        aria-label={t("Live call with Ana, Sprintia's voice assistant", "Llamada en directo con Ana, la asistente de voz de Sprintia")}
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
            <iframe src={live} title={t("Talk to Ana, live", "Habla con Ana en directo")} allow="microphone; autoplay" />
          )}
          <button type="button" className={s.spLiveClose} aria-label={t("Hang up and close", "Colgar y cerrar")} onClick={closeLive}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </dialog>
    </div>
  );
}

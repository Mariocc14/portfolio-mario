import { useEffect, useRef, useState } from "react";
import s from "./Demos.module.css";
import { REMITE_DEMO } from "./remiteDemo.gen";

// Remite's own landing demo (Remite/codigo/src/landing/demo.ts), ported to React: the brief,
// the email Remite built from it (the real HTML, in a scaled iframe) and the code it exports
// for each platform, with the personalisation tags highlighted the way Remite does.
const TAGS = /(\{\{[\s\S]*?\}\}\}?|\{%[\s\S]*?%\}|%%=?[\s\S]*?=?%%)/g;
const PLATFORMS = Object.keys(REMITE_DEMO.code);

export default function RemiteDemo() {
  const [platform, setPlatform] = useState("klaviyo");
  const [view, setView] = useState<"email" | "code">("email");
  const screen = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);

  // The email is 600 px wide: scale it to the slot, as Remite's landing does.
  useEffect(() => {
    const el = screen.current;
    const f = frame.current;
    if (!el || !f) return;
    const fit = () => {
      const k = el.clientWidth / 600;
      f.style.transform = `scale(${k})`;
      f.style.height = `${el.clientHeight / k}px`;
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    fit();
    return () => ro.disconnect();
  }, []);

  const c = REMITE_DEMO.code[platform];
  const html = c.excerpt.replace(TAGS, "<mark>$1</mark>").replace(/^(Subject):/m, "<i>$1:</i>");

  return (
    <div className={`${s.demo} ${s.remite}`}>
      <p className={s.rmBrief}>
        <span className={s.rmK}>Brief</span>
        {REMITE_DEMO.brief}
      </p>

      <div className={s.rmBody} data-view={view}>
        <div className={s.rmScreen} ref={screen}>
          <iframe
            ref={frame}
            src="/builds/remite-email.html"
            title="The welcome email Remite builds from the brief"
            // Our own static file, no scripts in it: same origin so it renders in-process,
            // and still sandboxed so nothing in it could run.
            sandbox="allow-same-origin"
            tabIndex={-1}
          />
        </div>

        <div className={s.rmCode}>
          <div className={s.rmTabs} role="tablist" aria-label="Export for">
            {PLATFORMS.map((p) => (
              <button
                key={p}
                type="button"
                role="tab"
                aria-selected={p === platform}
                onClick={() => {
                  setPlatform(p);
                  setView("code");
                }}
              >
                {REMITE_DEMO.code[p].label}
              </button>
            ))}
          </div>
          <pre>
            <code dangerouslySetInnerHTML={{ __html: html }} />
          </pre>
          <span className={s.rmSyntax}>
            {c.label} · {c.syntax}
          </span>
        </div>
      </div>

      {/* Narrow cards show one pane at a time. */}
      <div className={s.rmSwitch} role="group" aria-label="Show">
        <button type="button" aria-pressed={view === "email"} onClick={() => setView("email")}>The email</button>
        <button type="button" aria-pressed={view === "code"} onClick={() => setView("code")}>The code</button>
      </div>
    </div>
  );
}

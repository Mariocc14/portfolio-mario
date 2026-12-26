import { useEffect, useState } from "react";
import s from "./Demos.module.css";
import { useT } from "../i18n";

// Monkway's mobile Today screen (monkwayapp/src/components/mobile/MobileToday.tsx), in its dark
// palette (lib/palette.ts): the progress line and bar, the habit rows with streaks, and the
// CompletionCheck press, fill, stroke and ring, redone in CSS. Copy from i18n/desktop.ts.
const HABITS = [
  { name: "Run", es: "Correr", icon: "🏃", time: "07:00", streak: 3, color: "#31AB6A" },
  { name: "Clean", es: "Limpiar", icon: "🏠", time: "", streak: 1, color: "#3B82F6" },
  { name: "Journaling", es: "Diario", icon: "✏️", time: "22:30", streak: 1, color: "#A855F7" },
  { name: "Meditate", es: "Meditar", icon: "🌙", time: "", streak: 0, color: "#F59E0B" },
];

const checksLeft = (n: number) => (n === 1 ? "1 check left today, come on!" : `${n} checks left today, come on!`);
const checksLeftEs = (n: number) => (n === 1 ? "Te queda 1 check hoy, ¡vamos!" : `Te quedan ${n} checks hoy, ¡vamos!`);

export default function MonkwayDemo() {
  const t = useT();
  const [done, setDone] = useState([true, false, false, false]);
  // Which row just got ticked, and a counter so ticking it again replays the animation.
  const [bump, setBump] = useState<{ row: number; key: number } | null>(null);
  const bumped = bump?.row ?? null;

  useEffect(() => {
    if (!bump) return;
    const timer = window.setTimeout(() => setBump(null), 1050);
    return () => window.clearTimeout(timer);
  }, [bump]);

  const total = HABITS.length;
  const count = done.filter(Boolean).length;
  const percent = Math.round((count / total) * 100);
  const dayDone = count >= total;

  const toggle = (i: number) => {
    const next = !done[i];
    setDone((d) => d.map((x, j) => (j === i ? next : x)));
    if (next) setBump((b) => ({ row: i, key: (b?.key ?? 0) + 1 }));
  };

  return (
    <div className={`${s.demo} ${s.monkway}`}>
      <div className={s.mwProgress}>
        <strong>{percent}%</strong>
        <div className={s.mwTrack} aria-hidden="true">
          <div style={{ transform: `scaleX(${percent / 100})` }} />
        </div>
      </div>
      <p className={s.mwLine} key={count}>
        {dayDone && <span aria-hidden="true">✓ </span>}
        {dayDone ? t("Day complete! Not a single one left.", "¡Día completo! No queda ni uno.") : t(checksLeft, checksLeftEs)(total - count)}
      </p>

      <div className={s.mwCard}>
        {HABITS.map((h, i) => {
          const on = done[i];
          const streak = h.streak + (on ? 1 : 0);
          return (
            <div key={h.name} className={`${s.mwRow} ${on ? s.mwRowDone : ""}`}>
              <span className={s.mwIcon} style={{ background: on ? "rgba(49,171,106,.14)" : `${h.color}24` }} aria-hidden="true">
                {h.icon}
              </span>
              <span className={s.mwText}>
                <span className={s.mwName}>{t(h.name, h.es)}</span>
                <span className={s.mwMeta}>
                  {h.time}
                  {(streak > 0 || on) && (
                    <>
                      {h.time ? " · " : ""}🔥{" "}
                      <span className={on ? s.mwStreakOn : ""}>{streak}</span>
                      {bumped === i && (
                        <span key={bump?.key} className={s.mwPlus} aria-hidden="true">+1</span>
                      )}
                    </>
                  )}
                </span>
              </span>
              <button
                type="button"
                className={`${s.mwCheck} ${on ? s.mwCheckOn : ""}`}
                aria-label={on ? t(`Undo ${h.name}`, `Deshacer ${h.es}`) : t(`Complete ${h.name}`, `Completar ${h.es}`)}
                aria-pressed={on}
                onClick={() => toggle(i)}
              >
                <span className={s.mwFill} aria-hidden="true" />
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {on && bumped === i && <span key={bump?.key} className={s.mwRing} aria-hidden="true" />}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

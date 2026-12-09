import { useRef, useState } from "react";
import s from "./Demos.module.css";

// Phoodie's review screen (Phoodie/Views/ReviewView.swift), ported from SwiftUI: the outings
// found in the camera roll, one card at a time. Swipe right or tap Save to keep it, left or
// Skip to pass; tap the photo to see the next one. Colours from Design/Theme.swift, copy from
// Localizable.xcstrings, photos and places from Phoodie's own demo set.
type Outing = { day: string; place: string; city: string; photos: string[] };

const OUTINGS: Outing[] = [
  {
    day: "Saturday, Mar 2",
    place: "Taberna La Judería",
    city: "Córdoba",
    photos: ["/builds/phoodie-demo_salmorejo.jpg", "/builds/phoodie-demo_flamenquin.jpg"],
  },
  {
    day: "Friday, Mar 1",
    place: "Casa Merced",
    city: "Córdoba",
    photos: ["/builds/phoodie-demo_croquetas.jpg", "/builds/phoodie-demo_berenjenas.jpg"],
  },
  {
    day: "Thursday, Feb 29",
    place: "Bodegas del Potro",
    city: "Córdoba",
    photos: ["/builds/phoodie-pos_wine-bar_0.jpg", "/builds/phoodie-pos_beer-pub_1.jpg"],
  },
];

type Decision = { outing: number; save: boolean };

export default function PhoodieDemo() {
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [photo, setPhoto] = useState(0);
  const [dx, setDx] = useState(0);
  const [leaving, setLeaving] = useState<0 | 1 | -1>(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef<number | null>(null);
  const moved = useRef(false);

  const current = decisions.length;
  const queue = OUTINGS.length - current;
  const outing = OUTINGS[current];
  const saved = decisions.filter((d) => d.save).length;

  const decide = (save: boolean) => {
    if (!outing || leaving) return;
    setLeaving(save ? 1 : -1);
    window.setTimeout(() => {
      setDecisions((d) => [...d, { outing: current, save }]);
      setLeaving(0);
      setDx(0);
      setPhoto(0);
    }, 260);
  };

  const shownDx = leaving ? leaving * 420 : dx;

  return (
    <div className={`${s.demo} ${s.phoodie}`}>
      <div className={s.phHead}>
        <span className={s.phBig}>{queue}</span>
        <span className={s.phTitle}>
          {queue === 1 ? "outing to" : "outings to"}
          <b>review</b>
        </span>
      </div>

      <div className={s.phStack}>
        {queue > 1 && <div className={s.phBehind} aria-hidden="true" />}
        {outing ? (
          <>
            {shownDx !== 0 && (
              <div
                className={`${s.phReveal} ${shownDx > 0 ? s.phRevealSave : ""}`}
                style={{ opacity: Math.min(Math.abs(shownDx) / 90, 1) }}
                aria-hidden="true"
              >
                {shownDx > 0 ? "✓ Save" : "Skip ✕"}
              </div>
            )}
            <div
              className={s.phCard}
              style={{
                transform: `translateX(${shownDx}px) rotate(${shownDx / 18}deg)`,
                transition: dragging ? "none" : "transform .26s cubic-bezier(.34,1.56,.64,1)",
              }}
              role="group"
              aria-label={`Outing on ${outing.day}. ${outing.place}`}
              onPointerDown={(e) => {
                start.current = e.clientX;
                moved.current = false;
                setDragging(true);
                (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (start.current === null) return;
                const d = e.clientX - start.current;
                if (Math.abs(d) > 4) moved.current = true;
                setDx(d);
              }}
              onPointerUp={() => {
                if (start.current === null) return;
                start.current = null;
                setDragging(false);
                if (dx > 90) decide(true);
                else if (dx < -90) decide(false);
                else {
                  if (!moved.current) setPhoto((p) => (p + 1) % outing.photos.length);
                  setDx(0);
                }
              }}
              onPointerCancel={() => {
                start.current = null;
                setDragging(false);
                setDx(0);
              }}
            >
              <img src={outing.photos[photo]} alt="" draggable={false} />
              <div className={s.phShade} aria-hidden="true" />
              <div className={s.phTop}>
                <div className={s.phBars} aria-hidden="true">
                  {outing.photos.map((_, i) => (
                    <i key={i} className={i === photo ? s.phBarOn : ""} />
                  ))}
                </div>
                <span className={s.phPills}>
                  <i className={s.phPillGreen}>{outing.photos.length} photos</i>
                  <i className={s.phPillLilac}>{outing.city}</i>
                </span>
              </div>
              <div className={s.phInfo}>
                <strong>{outing.day}</strong>
                <span>{outing.place}</span>
              </div>
            </div>
          </>
        ) : (
          <div className={s.phDone}>
            <strong>{saved} {saved === 1 ? "place" : "places"} saved</strong>
            <span>Filed under Córdoba in your notebook.</span>
          </div>
        )}
      </div>

      <div className={s.phBar}>
        <button
          type="button"
          className={s.phUndo}
          aria-label="Undo"
          disabled={decisions.length === 0}
          onClick={() => {
            setDecisions((d) => d.slice(0, -1));
            setPhoto(0);
          }}
        >
          ↺
        </button>
        <button type="button" className={s.phSkip} disabled={!outing} onClick={() => decide(false)}>
          ✕ Skip
        </button>
        <button type="button" className={s.phSave} disabled={!outing} onClick={() => decide(true)}>
          ✓ Save
        </button>
      </div>
    </div>
  );
}

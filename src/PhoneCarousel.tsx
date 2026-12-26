import { useCallback, useEffect, useRef, useState } from "react";
import { useT } from "./i18n";
import styles from "./PhoneCarousel.module.css";

type Slide = { src: string; alt: string };

/* Real sends, one at a time, inside a phone. The phone stays put and its screen content
   slides; each screen scrolls on its own, so a long email can be read top to bottom. */
export default function PhoneCarousel({ slides }: { slides: Slide[] }) {
  const t = useT();
  const [idx, setIdx] = useState(0);
  const screens = useRef<(HTMLDivElement | null)[]>([]);
  const dragX = useRef<number | null>(null);
  const n = slides.length;

  const go = useCallback((to: number) => setIdx(((to % n) + n) % n), [n]);

  // Each email opens at its top, as it would in an inbox.
  useEffect(() => {
    screens.current.forEach((s, i) => {
      if (s && i !== idx) s.scrollTop = 0;
    });
  }, [idx]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
  };

  if (n === 0) return null;

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label={t("Real sends", "Envíos reales")}
      tabIndex={0}
      onKeyDown={onKey}
    >
      <div className={styles.stage}>
        {n > 1 && (
          <button type="button" className={`${styles.arrow} ${styles.arrowPrev}`} onClick={() => go(idx - 1)} aria-label={t("Previous send", "Envío anterior")}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
        )}

        <div className={styles.phone}>
          <span className={`${styles.btn} ${styles.btnAction}`} aria-hidden="true" />
          <span className={`${styles.btn} ${styles.btnVolUp}`} aria-hidden="true" />
          <span className={`${styles.btn} ${styles.btnVolDown}`} aria-hidden="true" />
          <span className={`${styles.btn} ${styles.btnPower}`} aria-hidden="true" />
          <div
            className={styles.screen}
            onPointerDown={(e) => { if (e.pointerType !== "mouse") dragX.current = e.clientX; }}
            onPointerUp={(e) => {
              if (dragX.current === null) return;
              const dx = e.clientX - dragX.current;
              dragX.current = null;
              if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
            }}
          >
            <div className={styles.statusBar} aria-hidden="true">
              <span className={styles.time}>9:41</span>
              <span className={styles.island}><span className={styles.lens} /></span>
              <span className={styles.status}>
                <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.5" y="5" width="3" height="6" rx="1" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" /><rect x="13.5" y="0" width="3" height="11" rx="1" /></svg>
                <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor"><path d="M7.5 2.2c2.2 0 4.2.8 5.7 2.2l1.1-1.1A9.6 9.6 0 0 0 7.5.6 9.6 9.6 0 0 0 .7 3.3l1.1 1.1A8 8 0 0 1 7.5 2.2Zm0 3.2c1.3 0 2.5.5 3.4 1.3L12 5.6a6.4 6.4 0 0 0-9 0l1.1 1.1c.9-.8 2.1-1.3 3.4-1.3Zm0 3.1c-.5 0-1 .2-1.3.5l1.3 1.3 1.3-1.3c-.3-.3-.8-.5-1.3-.5Z" /></svg>
                <span className={styles.battery}><span /></span>
              </span>
            </div>
            <div className={styles.track} style={{ transform: `translateX(-${idx * 100}%)` }}>
              {slides.map((s, i) => (
                <div
                  key={`${s.src}-${i}`}
                  ref={(el) => { screens.current[i] = el; }}
                  className={styles.slide}
                  aria-hidden={i !== idx}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} ${t("of", "de")} ${n}`}
                >
                  <img src={s.src} alt={s.alt} loading={i === 0 ? "eager" : "lazy"} draggable={false} />
                </div>
              ))}
            </div>
            <span className={styles.homeBar} aria-hidden="true" />
            <span className={styles.glare} aria-hidden="true" />
          </div>
        </div>

        {n > 1 && (
          <button type="button" className={`${styles.arrow} ${styles.arrowNext}`} onClick={() => go(idx + 1)} aria-label={t("Next send", "Envío siguiente")}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        )}
      </div>

      <div className={styles.footer}>
        <p className={styles.caption} aria-live="polite">{slides[idx].alt}</p>
        {n > 1 && (
          <div className={styles.dots}>
            {slides.map((s, i) => (
              <button
                key={`dot-${s.src}-${i}`}
                type="button"
                className={`${styles.dot} ${i === idx ? styles.dotActive : ""}`}
                onClick={() => go(i)}
                aria-label={`${t("Show send", "Ver envío")} ${i + 1}`}
                aria-current={i === idx}
              />
            ))}
          </div>
        )}
        <span className={styles.hint}>{t("Scroll inside the phone to read the whole email", "Desliza dentro del móvil para leer el email entero")}</span>
      </div>
    </div>
  );
}

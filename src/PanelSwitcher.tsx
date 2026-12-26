import { useState } from "react";
import { useT } from "./i18n";
import styles from "./PanelSwitcher.module.css";

type View = { src: string; alt: string; label: string; tall?: boolean };

// Whole product surfaces, one at a time, behind a segmented switch. Every image stays
// mounted so switching back is instant; only the active one is visible.
export default function PanelSwitcher({ views }: { views: View[] }) {
  const t = useT();
  const [idx, setIdx] = useState(0);

  return (
    <div className={styles.root}>
      <div
        className={styles.switch}
        role="tablist"
        aria-label={t("Choose a view", "Elegir vista")}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setIdx((i) => (i + 1) % views.length);
          if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + views.length) % views.length);
        }}
      >
        <span
          className={styles.thumb}
          style={{ width: `calc((100% - 8px) / ${views.length})`, transform: `translateX(${idx * 100}%)` }}
          aria-hidden="true"
        />
        {views.map((v, i) => (
          <button
            key={v.src}
            type="button"
            role="tab"
            id={`panel-tab-${i}`}
            aria-selected={i === idx}
            aria-controls={`panel-view-${i}`}
            tabIndex={i === idx ? 0 : -1}
            className={`${styles.tab} ${i === idx ? styles.tabActive : ""}`}
            onClick={() => setIdx(i)}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className={styles.stage}>
        {views.map((v, i) => (
          <figure
            key={v.src}
            id={`panel-view-${i}`}
            role="tabpanel"
            aria-labelledby={`panel-tab-${i}`}
            hidden={i !== idx}
            className={`${styles.view} ${v.tall ? styles.viewTall : ""}`}
          >
            <img src={v.src} alt={v.alt} loading={i === 0 ? "eager" : "lazy"} />
          </figure>
        ))}
      </div>
    </div>
  );
}

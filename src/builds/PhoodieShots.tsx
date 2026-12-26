import s from "./Demos.module.css";
import { useLocale, useT } from "../i18n";

// Phoodie's App Store screenshots (Phoodie/docs/store-screenshots/6.3, en and es), in the order the
// store shows them. The strip scrolls sideways and snaps to each shot.
const SHOTS = [
  { file: "1-home", alt: "Your restaurants, city by city", es: "Tus restaurantes, ciudad por ciudad" },
  { file: "2-review", alt: "Your food photos are already a journal", es: "Tus fotos de comida ya son un diario" },
  { file: "3-register", alt: "Save a place in 10 seconds", es: "Guarda un sitio en 10 segundos" },
  { file: "4-city", alt: "Filter by price, area or rating", es: "Filtra por precio, barrio o nota" },
  { file: "5-place", alt: "What you ordered, and if you'd go back", es: "Qué pediste y si volverías" },
  { file: "6-search", alt: "Search by dish, not just by name", es: "Busca por plato, no solo por nombre" },
];

export default function PhoodieShots() {
  const locale = useLocale();
  const t = useT();
  return (
    <div className={`${s.demo} ${s.phShots}`}>
      <ul className={s.phStrip} tabIndex={0} aria-label={t("Phoodie App Store screenshots", "Capturas de Phoodie en la App Store")}>
        {SHOTS.map((shot) => (
          <li key={shot.file}>
            <img
              src={`/builds/phoodie/${locale === "es" ? "es/" : ""}${shot.file}.webp`}
              alt={t(`Phoodie App Store screenshot: ${shot.alt}`, `Captura de Phoodie: ${shot.es}`)}
              width={320}
              height={696}
              loading="lazy"
              draggable={false}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

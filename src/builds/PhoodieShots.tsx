import s from "./Demos.module.css";

// Phoodie's App Store screenshots (Phoodie/docs/store-screenshots/6.3/en), in the order the
// store shows them. The strip scrolls sideways and snaps to each shot.
const SHOTS = [
  { file: "1-home", alt: "Your restaurants, city by city" },
  { file: "2-review", alt: "Your food photos are already a journal" },
  { file: "3-register", alt: "Save a place in 10 seconds" },
  { file: "4-city", alt: "Filter by price, area or rating" },
  { file: "5-place", alt: "What you ordered, and if you'd go back" },
  { file: "6-search", alt: "Search by dish, not just by name" },
];

export default function PhoodieShots() {
  return (
    <div className={`${s.demo} ${s.phShots}`}>
      <ul className={s.phStrip} tabIndex={0} aria-label="Phoodie App Store screenshots">
        {SHOTS.map((shot) => (
          <li key={shot.file}>
            <img
              src={`/builds/phoodie/${shot.file}.webp`}
              alt={`Phoodie App Store screenshot: ${shot.alt}`}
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

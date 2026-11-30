import { seededRandom } from "./random";
import styles from "./scenery.module.css";

const rand = seededRandom(42);
const STARS = Array.from({ length: 70 }, () => ({
  left: `${rand() * 100}%`,
  top: `${rand() * 46}%`,
  size: rand() < 0.15 ? 3 : 2,
  delay: `${rand() * 4}s`,
  duration: `${2 + rand() * 3}s`,
}));

export default function Sky() {
  return (
    <div className={`${styles.layer} ${styles.sky}`} aria-hidden>
      {STARS.map((s, i) => (
        <span
          key={i}
          className={styles.star}
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}
    </div>
  );
}

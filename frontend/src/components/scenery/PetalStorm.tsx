import type { CSSProperties } from "react";
import Sprite from "./Sprite";
import { seededRandom } from "./random";
import type { SpriteName } from "./sprites";
import styles from "./scenery.module.css";

const SPRITES: SpriteName[] = ["petal-1", "petal-2", "petal-3", "petal-4", "blossom-1"];
const rand = seededRandom(7);
const PETALS = Array.from({ length: 30 }, (_, i) => {
  const delay = `${-rand() * 18}s`;
  return {
    sprite: SPRITES[i % SPRITES.length],
    style: {
      left: `${-15 + rand() * 90}%`,
      top: `${-10 + rand() * 40}%`,
      animationDelay: delay,
      animationDuration: `${11 + rand() * 9}s`,
      "--spin": `${360 + rand() * 720}deg`,
    } as CSSProperties,
    swayStyle: { animationDuration: `${1.6 + rand() * 1.8}s`, animationDelay: delay },
    size: Math.round(10 + rand() * 12),
  };
});

/** Cherry blossom petals blown across the whole scene. */
export default function PetalStorm() {
  return (
    <div className={`${styles.layer} ${styles.petals}`} aria-hidden>
      {PETALS.map((p, i) => (
        <div key={i} className={styles.petal} style={p.style}>
          <div className={styles.petalSway} style={p.swayStyle}>
            <Sprite name={p.sprite} width={p.size} />
          </div>
        </div>
      ))}
    </div>
  );
}

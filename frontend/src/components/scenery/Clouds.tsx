import type { CSSProperties } from "react";
import Sprite from "./Sprite";
import type { SpriteName } from "./sprites";
import styles from "./scenery.module.css";

type Cloud = {
  sprite: SpriteName;
  top: number;
  width: number;
  duration: number;
  delay: number;
  opacity: number;
};

/** Front clouds are stacked above the moon, so they pass in front of it. */
const FRONT: Cloud[] = [
  { sprite: "cloud-2", top: 96, width: 300, duration: 95, delay: -30, opacity: 0.95 },
  { sprite: "cloud-4", top: 150, width: 230, duration: 120, delay: -85, opacity: 0.85 },
  { sprite: "cloud-7", top: 118, width: 190, duration: 80, delay: -5, opacity: 0.9 },
];
const BACK: Cloud[] = [
  { sprite: "cloud-1", top: 70, width: 210, duration: 140, delay: -60, opacity: 0.7 },
  { sprite: "cloud-5", top: 190, width: 220, duration: 110, delay: -20, opacity: 0.6 },
  { sprite: "cloud-9", top: 230, width: 180, duration: 150, delay: -100, opacity: 0.5 },
  { sprite: "cloud-6", top: 260, width: 200, duration: 130, delay: -45, opacity: 0.45 },
];

export default function Clouds({ layer }: { layer: "front" | "back" }) {
  const clouds = layer === "front" ? FRONT : BACK;
  return (
    <div
      className={`${styles.layer} ${styles.clouds} ${layer === "front" ? styles.cloudsFront : styles.cloudsBack}`}
      aria-hidden
    >
      {clouds.map((c) => (
        <div
          key={c.sprite}
          className={styles.cloud}
          style={
            {
              top: c.top,
              opacity: c.opacity,
              animationDuration: `${c.duration}s`,
              animationDelay: `${c.delay}s`,
              "--cloud-w": `${c.width}px`,
            } as CSSProperties
          }
        >
          <Sprite name={c.sprite} width={c.width} />
        </div>
      ))}
    </div>
  );
}

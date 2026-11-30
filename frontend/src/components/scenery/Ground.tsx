import Sprite from "./Sprite";
import styles from "./scenery.module.css";

/** The floor the crab walks on, with lanterns and bushes at both ends. */
export default function Ground() {
  return (
    <div className={`${styles.layer} ${styles.ground}`} aria-hidden>
      <div className={`${styles.groundProps} ${styles.groundPropsLeft}`}>
        <Sprite name="lantern-1" width={52} className={styles.lantern} />
        <Sprite name="bush-2" width={90} />
        <Sprite name="grass-1" width={56} />
      </div>
      <div className={`${styles.groundProps} ${styles.groundPropsRight}`}>
        <Sprite name="grass-2" width={56} />
        <Sprite name="bush-4" width={88} />
        <Sprite name="lantern-1" width={52} className={styles.lantern} />
      </div>
      <div className={styles.floor} />
    </div>
  );
}

import Sprite from "./Sprite";
import styles from "./scenery.module.css";

export default function Moon() {
  return (
    <div className={`${styles.layer} ${styles.moonLayer}`} aria-hidden>
      <div className={styles.moon}>
        <div className={styles.moonGlow} />
        <Sprite name="moon" width={150} eager />
      </div>
    </div>
  );
}

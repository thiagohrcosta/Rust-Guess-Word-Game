import Sprite from "./Sprite";
import styles from "./scenery.module.css";

/** Mount Fuji, the lake with the moon's reflection and distant trees. */
export default function Landscape() {
  return (
    <div className={`${styles.layer} ${styles.landscape}`} aria-hidden>
      <Sprite name="mountain" width={640} className={styles.mountain} eager />
      <div className={styles.lake}>
        <Sprite name="water" width={720} className={styles.lakeReflection} />
      </div>
      <Sprite name="tree-small-3" width={70} className={`${styles.deco} ${styles.treeFar1}`} />
      <Sprite name="tree-small-2" width={84} className={`${styles.deco} ${styles.treeFar2}`} />
      <Sprite name="bridge" width={220} className={`${styles.deco} ${styles.bridge}`} />
    </div>
  );
}

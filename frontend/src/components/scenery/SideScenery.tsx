import Sprite from "./Sprite";
import styles from "./scenery.module.css";

/** Cherry tree and pagoda on the left, torii gate on the right. */
export default function SideScenery() {
  return (
    <>
      <div className={`${styles.layer} ${styles.side}`} aria-hidden>
        <Sprite name="pagoda" width={230} className={`${styles.deco} ${styles.pagoda}`} />
        <Sprite name="lantern-2" width={70} className={`${styles.deco} ${styles.lanternLeft} ${styles.lantern}`} />
        <div className={`${styles.deco} ${styles.treeBig} ${styles.sway}`}>
          <Sprite name="tree-big" width={430} eager />
        </div>
        <Sprite
          name="branch-2"
          width={260}
          className={`${styles.deco} ${styles.branchTop} ${styles.sway} ${styles.swaySlow}`}
        />
      </div>

      <div className={`${styles.layer} ${styles.side}`} aria-hidden>
        <Sprite name="torii" width={210} className={`${styles.deco} ${styles.torii}`} />
        <Sprite name="lantern-3" width={52} className={`${styles.deco} ${styles.lanternRight} ${styles.lantern}`} />
        <Sprite name="rock-1" width={210} className={`${styles.deco} ${styles.rockRight}`} />
        <Sprite name="tree-small-1" width={140} className={`${styles.deco} ${styles.treeRight} ${styles.sway}`} />
        <Sprite
          name="branch-1"
          width={250}
          className={`${styles.deco} ${styles.branchRight} ${styles.sway} ${styles.swaySlow}`}
        />
      </div>
    </>
  );
}

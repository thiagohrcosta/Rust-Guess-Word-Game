import Sprite from "@/components/scenery/Sprite";
import { GamepadIcon } from "@/components/ui/icons";
import Panel from "@/components/ui/Panel";
import { cx } from "@/lib/cx";
import DemoBoard from "./DemoBoard";
import styles from "./ArcadeDemo.module.css";

/** Centre panel: a non-interactive preview of the game played by the crab. */
export default function ArcadeDemo({ className }: { className?: string }) {
  return (
    <Panel className={cx(styles.arcade, className)} aria-labelledby="arcade-title">
      <div className={styles.head}>
        <GamepadIcon tone="orange" size={30} />
        <h2 id="arcade-title">ARCADE MINI-GAME</h2>
        <span className={styles.live}>
          <i aria-hidden /> LIVE DEMO
        </span>
      </div>

      <div className={styles.body}>
        <Sprite name="mountain" width={210} className={cx(styles.decor, styles.decorLeft)} />
        <Sprite name="lantern-3" width={44} className={cx(styles.decor, styles.decorRight)} />

        <div className={styles.mystery}>
          <Sprite name="crab-thinking" width={78} className={styles.mysteryCrab} />
          <div>
            <h3>SOLVE THE MYSTERY</h3>
            <p>Guess the hidden programming word</p>
          </div>
        </div>

        <DemoBoard />
      </div>
    </Panel>
  );
}

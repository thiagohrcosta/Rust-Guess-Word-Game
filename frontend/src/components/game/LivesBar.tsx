import Sprite from "@/components/scenery/Sprite";
import styles from "./LivesBar.module.css";

type Props = { lives: number; maxLives: number };

export default function LivesBar({ lives, maxLives }: Props) {
  const mistakes = maxLives - lives;
  return (
    <div className={styles.bar}>
      <span className={styles.hearts} aria-hidden>
        {Array.from({ length: maxLives }, (_, i) => (
          <Sprite key={i} name={i < lives ? "heart-full" : "heart-empty"} width={20} />
        ))}
      </span>
      <span>
        LIVES: {lives}/{maxLives}
      </span>
      <span className={styles.separator} aria-hidden>
        |
      </span>
      <span>
        MISTAKES: {mistakes}/{maxLives}
      </span>
    </div>
  );
}

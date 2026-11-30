import type { Ref } from "react";
import { ALPHABET_ROWS } from "@/features/game/constants";
import type { KeyStatus } from "@/features/game/types";
import { cx } from "@/lib/cx";
import styles from "./LetterKeyboard.module.css";

type Props = {
  statuses: Readonly<Partial<Record<string, KeyStatus>>>;
  /** Makes the keys real buttons. Without it the keyboard is display-only. */
  onPress?: (letter: string) => void;
  /** Exposes each key's element, e.g. so the crab mascot can walk to it. */
  keyRef?: (letter: string) => Ref<HTMLElement>;
};

/** On-screen A–Z keyboard. */
export default function LetterKeyboard({ statuses, onPress, keyRef }: Props) {
  const interactive = Boolean(onPress);
  return (
    <div className={styles.keyboard} aria-hidden={!interactive}>
      {ALPHABET_ROWS.map((row, r) => (
        <div className={styles.row} key={r}>
          {row.map((letter) => {
            const status = statuses[letter];
            const className = cx(styles.key, status && styles[status]);
            return interactive ? (
              <button
                key={letter}
                ref={keyRef?.(letter) as Ref<HTMLButtonElement>}
                type="button"
                className={className}
                disabled={status !== undefined}
                onClick={() => onPress?.(letter)}
              >
                {letter}
              </button>
            ) : (
              <span key={letter} ref={keyRef?.(letter)} className={className}>
                {letter}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

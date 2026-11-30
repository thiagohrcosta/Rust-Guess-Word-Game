import { cx } from "@/lib/cx";
import styles from "./WordSlots.module.css";

type Props = {
  /** One entry per letter of the word; `null` while still hidden. */
  letters: ReadonlyArray<string | null>;
  solved?: boolean;
};

/** The hidden word, shown as `_` slots that light up when revealed. */
export default function WordSlots({ letters, solved = false }: Props) {
  const label = letters.map((l) => l ?? "blank").join(", ");
  return (
    <div className={cx(styles.slots, solved && styles.solved)} role="img" aria-label={`Word: ${label}`}>
      {letters.map((letter, i) => (
        <span
          key={i}
          className={cx(styles.slot, letter !== null && styles.revealed)}
          style={{ animationDelay: `${i * 0.12}s` }}
        >
          {letter ?? "_"}
        </span>
      ))}
    </div>
  );
}

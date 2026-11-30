import type { ReactNode } from "react";
import { CodeIcon, MountainIcon, ToriiIcon, TrophyIcon } from "@/components/ui/icons";
import Panel from "@/components/ui/Panel";
import { cx } from "@/lib/cx";
import styles from "./FeatureCards.module.css";

const CARDS: ReadonlyArray<{ icon: ReactNode; title: string; text: string }> = [
  {
    icon: <ToriiIcon tone="red" size={32} />,
    title: "Choose your Challenge",
    text: "Different categories and difficulty levels.",
  },
  { icon: <TrophyIcon tone="gold" size={32} />, title: "Leaderboard", text: "Compete for the best time and score." },
  {
    icon: <MountainIcon tone="orange" size={32} />,
    title: "Explore the World",
    text: "A Japanese-inspired arcade experience.",
  },
  {
    icon: <CodeIcon tone="orange" size={32} />,
    title: "Rust + Next.js",
    text: "Rust API on the backend, Next.js on the frontend.",
  },
];

export default function FeatureCards({ className }: { className?: string }) {
  return (
    <Panel className={cx(styles.cards, className)} aria-label="Highlights">
      {CARDS.map((card) => (
        <div key={card.title} className={styles.card}>
          <span className={styles.icon}>{card.icon}</span>
          <span>
            <strong>{card.title}</strong>
            <small>{card.text}</small>
          </span>
        </div>
      ))}
    </Panel>
  );
}

import ButtonLink from "@/components/ui/Button";
import { CheckIcon, GithubIcon, StarIcon } from "@/components/ui/icons";
import Panel from "@/components/ui/Panel";
import { siteConfig } from "@/lib/config";
import { cx } from "@/lib/cx";
import styles from "./FeatureList.module.css";

const FEATURES = [
  "Terminal game (CLI)",
  "Multiple word lists",
  "Lives and validation",
  "Colorful terminal UI",
  "Open source (MIT)",
] as const;

export default function FeatureList({ className }: { className?: string }) {
  return (
    <Panel id="features" className={cx(styles.features, className)} aria-labelledby="features-title">
      <h2 id="features-title">
        <StarIcon tone="orange" size={28} /> FEATURES
      </h2>
      <ul>
        {FEATURES.map((feature) => (
          <li key={feature}>
            <CheckIcon tone="green" /> {feature}
          </li>
        ))}
      </ul>
      <ButtonLink variant="outline" size="sm" block href={siteConfig.repoUrl} target="_blank" rel="noreferrer">
        <GithubIcon /> VIEW ON GITHUB
      </ButtonLink>
    </Panel>
  );
}

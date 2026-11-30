import Link from "next/link";
import ButtonLink from "@/components/ui/Button";
import { BookIcon, DownloadIcon, GamepadIcon, GithubIcon, TrophyIcon } from "@/components/ui/icons";
import { siteConfig } from "@/lib/config";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/" aria-label={`${siteConfig.name} home`}>
        <span className={styles.logo} aria-hidden>
          R
        </span>
        <span className={styles.brandText}>
          <strong>
            GUESS THE <em>WORD</em>
          </strong>
          <small>{siteConfig.tagline}</small>
        </span>
      </Link>

      <nav className={styles.nav} aria-label="Main">
        <a href="#game">
          <GamepadIcon /> THE GAME
        </a>
        <a href="#game">
          <TrophyIcon tone="gold" /> LEADERBOARD
        </a>
        <a href="#features">
          <BookIcon /> ABOUT
        </a>
        <a href={siteConfig.repoUrl} target="_blank" rel="noreferrer">
          <GithubIcon /> GITHUB
        </a>
      </nav>

      <ButtonLink
        variant="outline"
        size="sm"
        className={styles.download}
        href={siteConfig.releasesUrl}
        target="_blank"
        rel="noreferrer"
      >
        <DownloadIcon /> DOWNLOAD
      </ButtonLink>
    </header>
  );
}

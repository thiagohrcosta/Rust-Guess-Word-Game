import Sprite from "@/components/scenery/Sprite";
import ButtonLink from "@/components/ui/Button";
import PlayNowButton from "./demo/PlayNowButton";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <span className={styles.badge}>A NEW ARCADE EXPERIENCE</span>
      <h1 id="hero-title" className={styles.title}>
        GUESS THE <span>WORD</span>
      </h1>
      <p className={styles.subtitle}>Think fast. Find the word. Beat the mystery.</p>
      <div className={styles.actions}>
        <PlayNowButton />
        <ButtonLink variant="ghost" href="#features">
          EXPLORE GAME
        </ButtonLink>
      </div>
      <p className={styles.built}>
        RUST BACKEND · NEXT.JS FRONTEND <Sprite name="crab-happy" width={30} />
      </p>
    </section>
  );
}

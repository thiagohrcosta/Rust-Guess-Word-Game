"use client";

import LetterKeyboard from "@/components/game/LetterKeyboard";
import LivesBar from "@/components/game/LivesBar";
import WordSlots from "@/components/game/WordSlots";
import { MAX_LIVES } from "@/features/game/constants";
import { useDemoControls, useDemoState } from "../demo/DemoProvider";
import { DEMO_WORD, demoTarget } from "../demo/script";
import styles from "./ArcadeDemo.module.css";

/** Live part of the arcade panel, driven by the crab demo. */
export default function DemoBoard() {
  const { keys, revealed, solved } = useDemoState();
  const { targetRef } = useDemoControls();
  const letters = DEMO_WORD.map((letter, i) => (revealed[i] ? letter : null));

  return (
    <>
      <WordSlots letters={letters} solved={solved} />
      <LivesBar lives={MAX_LIVES} maxLives={MAX_LIVES} />
      <LetterKeyboard statuses={keys} keyRef={(letter) => targetRef(demoTarget.key(letter))} />
      <p className={styles.hint}>
        {solved ? "Mystery solved! Now it's your turn." : "Choose a letter to discover the word."}
      </p>
    </>
  );
}

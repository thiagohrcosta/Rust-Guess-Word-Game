"use client";

import ButtonLink from "@/components/ui/Button";
import { PlayIcon } from "@/components/ui/icons";
import { useDemoControls, useDemoDone } from "./DemoProvider";
import { demoTarget } from "./script";

/** PLAY NOW button; pulses once the crab lands on it. */
export default function PlayNowButton() {
  const done = useDemoDone();
  const { targetRef } = useDemoControls();
  return (
    <ButtonLink ref={targetRef(demoTarget.play)} variant="play" beacon={done} href="#game">
      <PlayIcon /> PLAY NOW
    </ButtonLink>
  );
}

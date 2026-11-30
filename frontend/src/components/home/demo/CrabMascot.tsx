"use client";

import { useEffect, useEffectEvent, useRef } from "react";
import Sprite from "@/components/scenery/Sprite";
import { SPRITES } from "@/components/scenery/sprites";
import { STAGE } from "@/lib/stage";
import { createStageGeometry, playDemo } from "./choreography";
import { CRAB_BOX_HEIGHT, CRAB_FRAMES, CRAB_SCALE, CRAB_WIDTH, createCrabActor, type CrabActor } from "./crabActor";
import { useDemoControls } from "./DemoProvider";
import styles from "./CrabMascot.module.css";

const RESIZE_DEBOUNCE_MS = 200;

// Static markup, hoisted so it is created once.
const frames = CRAB_FRAMES.map((f) => (
  <span key={f} className={styles.frame} data-frame-name={f} data-active={f === "idle" ? "" : undefined}>
    <Sprite name={`crab-${f}`} width={Math.round(SPRITES[`crab-${f}`][0] * CRAB_SCALE)} eager />
  </span>
));

/** The detective crab that plays the home page demo. Click it to replay. */
export default function CrabMascot() {
  const rootRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLSpanElement>(null);
  const bubbleRef = useRef<HTMLSpanElement>(null);
  const actorRef = useRef<CrabActor | null>(null);
  const { dispatch, getTarget } = useDemoControls();

  function geometry() {
    return createStageGeometry(rootRef.current!, getTarget, STAGE.floorHeight);
  }

  function replay() {
    const actor = actorRef.current;
    if (!actor) return;
    playDemo(actor, { geometry: geometry(), dispatch }).catch((error: unknown) => {
      actor.dispose();
      actor.setFlag("visible", false);
      reportError(error);
    });
  }

  const onReady = useEffectEvent(replay);

  const onResize = useEffectEvent((widthChanged: boolean) => {
    const actor = actorRef.current;
    if (!actor) return;
    if (actor.isFinished) actor.place(geometry().playTop());
    else if (widthChanged) replay();
  });

  useEffect(() => {
    const actor = createCrabActor({ root: rootRef.current!, body: bodyRef.current!, bubble: bubbleRef.current! });
    actorRef.current = actor;

    // Fonts change the layout the crab walks on, so wait for them.
    let alive = true;
    void document.fonts.ready.then(() => {
      if (alive) onReady();
    });

    let lastWidth = window.innerWidth;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const handleResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const width = window.innerWidth;
        onResize(width !== lastWidth);
        lastWidth = width;
      }, RESIZE_DEBOUNCE_MS);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      alive = false;
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
      actor.dispose();
      actorRef.current = null;
    };
  }, []);

  return (
    <button
      ref={rootRef}
      type="button"
      className={styles.crab}
      style={{ width: CRAB_WIDTH, height: CRAB_BOX_HEIGHT }}
      onClick={replay}
      aria-label="Replay the crab demo"
      title="Replay"
    >
      <span ref={bubbleRef} className={styles.bubble} hidden />
      <span className={styles.shadow} />
      <span className={styles.size}>
        <span className={styles.flip}>
          <span ref={bodyRef} className={styles.body}>
            {frames}
          </span>
        </span>
      </span>
    </button>
  );
}

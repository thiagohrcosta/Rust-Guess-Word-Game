import type { Dispatch } from "react";
import { Cancelled, type CrabActor, type Point } from "./crabActor";
import type { DemoAction } from "./DemoProvider";
import { demoTarget, TYPING_ORDER } from "./script";

/** How far the crab's feet sink into a surface, so it looks planted. */
const FOOT_SINK = 10;

export type StageGeometry = ReturnType<typeof createStageGeometry>;

/**
 * Positions of the crab's targets, in unscaled stage pixels. The stage may be
 * CSS-scaled to fit the viewport, so client rects are divided by the scale.
 */
export function createStageGeometry(
  crab: HTMLElement,
  getTarget: (id: string) => HTMLElement | undefined,
  floorHeight: number,
) {
  const stage = () => {
    const el = crab.offsetParent;
    if (!(el instanceof HTMLElement)) throw new Error("Crab must be inside a positioned stage");
    return el;
  };

  const topOf = (id: string, offsetX: (width: number) => number, sink: number): Point => {
    const el = getTarget(id);
    if (!el) throw new Error(`Demo target "${id}" is not mounted`);
    const s = stage();
    const sr = s.getBoundingClientRect();
    const scale = sr.width / s.offsetWidth || 1;
    const r = el.getBoundingClientRect();
    return {
      x: (r.left - sr.left) / scale + offsetX(r.width / scale),
      y: (r.top - sr.top) / scale + sink,
    };
  };

  return {
    floorY: () => stage().clientHeight - floorHeight + FOOT_SINK,
    keyTop: (letter: string) => topOf(demoTarget.key(letter), (w) => w / 2, 6),
    /** Sits on the right end of the button, leaving its label visible. */
    playTop: () => topOf(demoTarget.play, (w) => w - 30, 8),
  };
}

type Deps = { geometry: StageGeometry; dispatch: Dispatch<DemoAction> };

function settleOnPlayButton(actor: CrabActor, { dispatch }: Deps) {
  dispatch({ type: "finish" });
  actor.setFrame("happy");
  actor.setFacing("left");
  actor.say("PLAY!");
  actor.finish();
}

/** Jumps straight to the end state (used for prefers-reduced-motion). */
function showFinalState(actor: CrabActor, deps: Deps) {
  actor.begin();
  deps.dispatch({ type: "complete" });
  actor.reset();
  actor.place(deps.geometry.playTop());
  actor.setFlag("visible", true);
  settleOnPlayButton(actor, deps);
}

/**
 * The home page show: the crab walks along the floor, hops onto the
 * keyboard, types R-U-S-T, celebrates and then jumps onto PLAY NOW.
 * Starting it again cancels the previous run.
 */
export async function playDemo(actor: CrabActor, deps: Deps): Promise<void> {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    showFinalState(actor, deps);
    return;
  }

  const { geometry, dispatch } = deps;
  const run = actor.begin();
  dispatch({ type: "reset" });
  actor.reset();

  try {
    actor.place({ x: -90, y: geometry.floorY() });
    actor.setFlag("visible", true);
    await run.wait(600);

    // 1. Walk along the floor until it is under the keyboard.
    const firstKey = geometry.keyTop(TYPING_ORDER[0]);
    await run.walkTo({ x: firstKey.x - 80, y: geometry.floorY() });

    // 2. Study the mystery for a moment.
    actor.setFrame("thinking");
    await run.wait(900);
    actor.setFrame("surprised");
    await run.wait(450);
    actor.setFrame("idle");

    // 3. Hop onto the keyboard (shrinking to fit the keys) and type the word.
    actor.setFlag("small", true);
    for (const [i, letter] of TYPING_ORDER.entries()) {
      const target = geometry.keyTop(letter);
      const dist = Math.abs(target.x - actor.position.x);
      await run.jumpTo(target, i === 0 ? 60 : 26, i === 0 ? 650 : Math.max(380, dist * 3.2));

      dispatch({ type: "press", letter });
      actor.squash("land");
      await run.wait(200);
      dispatch({ type: "confirm", letter });
      actor.setFrame("happy");
      await run.wait(450);
      actor.setFrame("idle");
      await run.wait(140);
    }

    // 4. Celebrate.
    dispatch({ type: "solve" });
    actor.setFrame("win");
    actor.say("SOLVED!");
    await run.wait(1500);
    actor.say(null);

    // 5. Big jump onto PLAY NOW and stay there.
    actor.setFrame("happy");
    actor.setFlag("small", false);
    await run.jumpTo(geometry.playTop(), 90, 1150);
    settleOnPlayButton(actor, deps);
  } catch (e) {
    if (!(e instanceof Cancelled)) throw e;
  }
}

import { SPRITES } from "@/components/scenery/sprites";

export const CRAB_FRAMES = ["idle", "blink", "talk", "happy", "surprised", "thinking", "win"] as const;
export type CrabFrame = (typeof CRAB_FRAMES)[number];
export type Point = { x: number; y: number };

export const CRAB_WIDTH = 112;
export const CRAB_SCALE = CRAB_WIDTH / SPRITES["crab-idle"][0];
/** Height of the tallest frame, so every frame fits the same box. */
export const CRAB_BOX_HEIGHT = Math.round(SPRITES["crab-thinking"][1] * CRAB_SCALE);

const WALK_SPEED = 150; // px per second
const CHEER_LOOP: readonly CrabFrame[] = ["happy", "talk", "happy", "blink", "happy", "talk"];

/** Thrown inside a run when a newer run (or unmount) took over the crab. */
export class Cancelled extends Error {
  constructor() {
    super("Crab run cancelled");
    this.name = "Cancelled";
  }
}

/** Motion helpers bound to one run; they throw `Cancelled` once it is stale. */
export type CrabRun = {
  wait: (ms: number) => Promise<void>;
  walkTo: (target: Point) => Promise<void>;
  jumpTo: (target: Point, height: number, duration: number) => Promise<void>;
};

type Flag = "visible" | "walking" | "small" | "done";

/**
 * Imperative controller for the crab mascot. It animates the DOM directly
 * (Web Animations API + data attributes) so the show causes no React
 * re-renders. `pos` is the point under the crab's feet, in stage pixels.
 */
export function createCrabActor(els: { root: HTMLElement; body: HTMLElement; bubble: HTMLElement }) {
  const { root, body, bubble } = els;
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frames = root.querySelectorAll<HTMLElement>("[data-frame-name]");

  let pos: Point = { x: -120, y: 0 };
  let token = 0;
  let anim: Animation | null = null;
  let cheer: ReturnType<typeof setInterval> | undefined;
  let finished = false;

  const transformFor = (p: Point) =>
    `translate(${Math.round(p.x - CRAB_WIDTH / 2)}px, ${Math.round(p.y - CRAB_BOX_HEIGHT)}px)`;

  function place(p: Point) {
    pos = p;
    root.style.transform = transformFor(p);
  }

  function setFrame(frame: CrabFrame) {
    frames.forEach((el) => el.toggleAttribute("data-active", el.dataset.frameName === frame));
  }

  function setFlag(flag: Flag, on: boolean) {
    root.toggleAttribute(`data-${flag}`, on);
  }

  function setFacing(dir: "left" | "right") {
    root.dataset.facing = dir;
  }

  function faceTowards(x: number) {
    const dx = x - pos.x;
    if (Math.abs(dx) > 2) setFacing(dx > 0 ? "right" : "left");
  }

  function say(text: string | null) {
    bubble.hidden = !text;
    if (!text) return;
    bubble.textContent = text;
    if (reducedMotion()) return;
    bubble.animate([{ transform: "scale(0)" }, { transform: "scale(1)" }], {
      duration: 350,
      easing: "cubic-bezier(0.3, 1.6, 0.5, 1)",
    });
  }

  function squash(kind: "crouch" | "land") {
    if (reducedMotion()) return;
    const keyframes =
      kind === "crouch"
        ? [{ transform: "scale(1, 1)" }, { transform: "scale(1.12, 0.82)" }, { transform: "scale(1, 1)" }]
        : [{ transform: "scale(1.2, 0.78)" }, { transform: "scale(0.94, 1.07)" }, { transform: "scale(1, 1)" }];
    body.animate(keyframes, { duration: kind === "crouch" ? 180 : 280, easing: "ease-out" });
  }

  function stop() {
    token++;
    anim?.cancel();
    anim = null;
    clearInterval(cheer);
    cheer = undefined;
    finished = false;
  }

  /** Back to the initial pose (keeps the current position). */
  function reset() {
    (["done", "small", "walking"] as const).forEach((f) => setFlag(f, false));
    say(null);
    setFrame("idle");
    setFacing("right");
  }

  /** Cancels any run in progress and starts a new one. */
  function begin(): CrabRun {
    stop();
    const id = token;
    const guard = () => {
      if (id !== token) throw new Cancelled();
    };

    const wait = async (ms: number) => {
      await new Promise((resolve) => setTimeout(resolve, ms));
      guard();
    };

    const move = async (points: Point[], duration: number) => {
      guard();
      const a = root.animate(
        points.map((p) => ({ transform: transformFor(p) })),
        { duration, easing: "linear", fill: "forwards" },
      );
      anim = a;
      try {
        await a.finished;
      } catch {
        throw new Cancelled();
      }
      guard();
      place(points[points.length - 1]);
      a.cancel();
    };

    return {
      wait,
      async walkTo(target) {
        faceTowards(target.x);
        setFlag("walking", true);
        try {
          const dist = Math.hypot(target.x - pos.x, target.y - pos.y);
          await move([pos, target], (dist / WALK_SPEED) * 1000);
        } finally {
          setFlag("walking", false);
        }
      },
      async jumpTo(target, height, duration) {
        faceTowards(target.x);
        squash("crouch");
        await wait(150);
        const from = pos;
        const arc = height + Math.abs(from.y - target.y) / 2;
        const steps = 28;
        const points = Array.from({ length: steps + 1 }, (_, i) => {
          const t = i / steps;
          return {
            x: from.x + (target.x - from.x) * t,
            y: from.y + (target.y - from.y) * t - 4 * arc * t * (1 - t),
          };
        });
        await move(points, duration);
        squash("land");
      },
    };
  }

  /** Idle loop while waiting on the PLAY NOW button. */
  function finish() {
    finished = true;
    setFlag("done", true);
    clearInterval(cheer);
    if (reducedMotion()) return;
    let i = 0;
    cheer = setInterval(() => {
      i = (i + 1) % CHEER_LOOP.length;
      setFrame(CHEER_LOOP[i]);
    }, 650);
  }

  return {
    begin,
    finish,
    reset,
    place,
    setFrame,
    setFlag,
    setFacing,
    say,
    squash,
    dispose: stop,
    get position() {
      return pos;
    },
    get isFinished() {
      return finished;
    },
  };
}

export type CrabActor = ReturnType<typeof createCrabActor>;

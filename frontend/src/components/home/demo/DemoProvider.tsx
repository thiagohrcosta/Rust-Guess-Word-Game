"use client";

import { createContext, use, useMemo, useReducer, useRef, type Dispatch, type ReactNode, type RefCallback } from "react";
import type { KeyStatus } from "@/features/game/types";
import { DEMO_WORD } from "./script";

export type DemoState = {
  keys: Readonly<Partial<Record<string, KeyStatus>>>;
  revealed: readonly boolean[];
  solved: boolean;
  /** The crab finished the show and is waiting on the PLAY NOW button. */
  done: boolean;
};

export type DemoAction =
  | { type: "reset" }
  | { type: "press"; letter: string }
  | { type: "confirm"; letter: string }
  | { type: "solve" }
  | { type: "finish" }
  | { type: "complete" };

type DemoControls = {
  dispatch: Dispatch<DemoAction>;
  /** Callback ref that registers an element the crab can walk to. */
  targetRef: (id: string) => RefCallback<HTMLElement>;
  getTarget: (id: string) => HTMLElement | undefined;
};

const initialState: DemoState = {
  keys: {},
  revealed: DEMO_WORD.map(() => false),
  solved: false,
  done: false,
};

const isInWord = (letter: string) => (DEMO_WORD as readonly string[]).includes(letter);

function reducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case "reset":
      return initialState;
    case "press":
      return { ...state, keys: { ...state.keys, [action.letter]: "pressed" } };
    case "confirm":
      return {
        ...state,
        keys: { ...state.keys, [action.letter]: isInWord(action.letter) ? "correct" : "wrong" },
        revealed: state.revealed.map((shown, i) => shown || DEMO_WORD[i] === action.letter),
      };
    case "solve":
      return { ...state, solved: true };
    case "finish":
      return { ...state, done: true };
    case "complete":
      return {
        keys: Object.fromEntries(DEMO_WORD.map((l) => [l, "correct"])),
        revealed: DEMO_WORD.map(() => true),
        solved: true,
        done: true,
      };
  }
}

// State and controls live in separate contexts: controls never change, so
// components that only register targets or dispatch never re-render.
const DemoStateContext = createContext<DemoState | null>(null);
const DemoDoneContext = createContext(false);
const DemoControlsContext = createContext<DemoControls | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const targets = useRef(new Map<string, HTMLElement>());

  const controls = useMemo<DemoControls>(() => {
    const refCallbacks = new Map<string, RefCallback<HTMLElement>>();
    return {
      dispatch,
      targetRef(id) {
        let cb = refCallbacks.get(id);
        if (!cb) {
          cb = (el) => {
            if (el) targets.current.set(id, el);
            else targets.current.delete(id);
          };
          refCallbacks.set(id, cb);
        }
        return cb;
      },
      getTarget: (id) => targets.current.get(id),
    };
  }, []);

  return (
    <DemoControlsContext value={controls}>
      <DemoStateContext value={state}>
        <DemoDoneContext value={state.done}>{children}</DemoDoneContext>
      </DemoStateContext>
    </DemoControlsContext>
  );
}

export function useDemoState(): DemoState {
  const ctx = use(DemoStateContext);
  if (!ctx) throw new Error("useDemoState must be used inside <DemoProvider>");
  return ctx;
}

/** Whether the crab is waiting on PLAY NOW (re-renders only when it flips). */
export function useDemoDone(): boolean {
  return use(DemoDoneContext);
}

export function useDemoControls(): DemoControls {
  const ctx = use(DemoControlsContext);
  if (!ctx) throw new Error("useDemoControls must be used inside <DemoProvider>");
  return ctx;
}

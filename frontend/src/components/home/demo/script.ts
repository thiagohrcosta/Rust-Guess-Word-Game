/** The word the crab "guesses" in the home page demo. */
export const DEMO_WORD = ["R", "U", "S", "T"] as const;

/** Order in which the crab presses the keys. */
export const TYPING_ORDER: readonly string[] = ["R", "U", "S", "T"];

/** Ids of the DOM elements the crab walks to (see DemoProvider). */
export const demoTarget = {
  key: (letter: string) => `key-${letter}`,
  play: "play-now",
} as const;

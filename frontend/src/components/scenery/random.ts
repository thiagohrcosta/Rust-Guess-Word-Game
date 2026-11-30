/**
 * Deterministic PRNG (LCG). Scenery is generated at module load, so the
 * server and the client must produce identical values to avoid hydration
 * mismatches, and Math.random() is not allowed during prerendering.
 */
export function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

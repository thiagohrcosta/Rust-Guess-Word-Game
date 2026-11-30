/**
 * The home page is laid out on a fixed "design" stage (like a game canvas)
 * and scaled to fit the viewport, so it always fills exactly 100vh.
 * Below `mobileBreakpoint` the page falls back to a normal scrolling layout.
 */
export const STAGE = {
  designHeight: 960,
  minDesignWidth: 1280,
  maxFit: 1.6,
  /** Keep in sync with `@media (max-width: 759px)` in the CSS Modules. */
  mobileBreakpoint: 760,
  floorHeight: 64,
} as const;

/**
 * Runs before first paint (inline in <head>) so the stage never renders at
 * the wrong scale. Sets `--fit` and `data-fit` on <html> and keeps them in
 * sync on resize. It only affects pages that render a `[data-stage]` element
 * (see globals.css), so other routes scroll normally.
 */
export const stageFitScript = `(function(){var d=document.documentElement;function f(){var w=innerWidth,h=innerHeight;if(w<${STAGE.mobileBreakpoint}){d.dataset.fit="off";d.style.setProperty("--fit","1");return}d.dataset.fit="on";d.style.setProperty("--fit",String(Math.min(h/${STAGE.designHeight},w/${STAGE.minDesignWidth},${STAGE.maxFit})))}f();addEventListener("resize",f)})();`;

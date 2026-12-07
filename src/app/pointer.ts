import type { App } from "./app";
import { setPaused } from "./pause";

const SWIPE_DIST = 30;
const SWIPE_TIME = 250;

interface Swipe {
  id: number;
  y0: number;
  t0: number;
  dived: boolean;
}

export function bindPointer(app: App): void {
  const { game, audio } = app;
  let swipe: Swipe | null = null;

  window.addEventListener("pointerdown", (e) => {
    if (game.paused) {
      setPaused(app, false);
      return;
    }
    audio.unlock();
    swipe = {
      id: e.pointerId,
      y0: e.clientY,
      t0: performance.now(),
      dived: false,
    };
    game.jumpPress();
  });

  window.addEventListener("pointermove", (e) => {
    if (!swipe || e.pointerId !== swipe.id || swipe.dived) return;
    if (performance.now() - swipe.t0 > SWIPE_TIME) return;
    if (e.clientY - swipe.y0 > SWIPE_DIST) {
      swipe.dived = true;
      game.dive();
    }
  });

  window.addEventListener("pointerup", (e) => {
    if (swipe && e.pointerId === swipe.id) swipe = null;
    game.jumpRelease();
  });

  window.addEventListener("pointercancel", () => {
    swipe = null;
  });
}

import type { App } from "./app";
import { setPaused } from "./pause";

const JUMP_KEYS = new Set(["Space", "ArrowUp", "KeyW"]);
const DIVE_KEYS = new Set(["ArrowDown", "KeyS"]);

export function bindKeyboard(app: App): void {
  const { game, audio, hud } = app;

  window.addEventListener("keydown", (e) => {
    if (e.code === "Escape" || e.code === "KeyP") {
      setPaused(app, !game.paused);
      return;
    }
    if (e.code === "KeyM") {
      hud.toast(audio.toggleMute() ? "muted" : "sound on");
      return;
    }
    if (game.paused) return;
    if (JUMP_KEYS.has(e.code)) {
      e.preventDefault();
      if (!e.repeat) {
        audio.unlock();
        game.jumpPress();
      }
    } else if (DIVE_KEYS.has(e.code)) {
      e.preventDefault();
      if (!e.repeat) game.dive();
    }
  });

  window.addEventListener("keyup", (e) => {
    if (JUMP_KEYS.has(e.code)) game.jumpRelease();
  });
}

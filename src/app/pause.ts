import type { App } from "./app";

export function setPaused(app: App, paused: boolean): void {
  const { game, audio, hud } = app;
  if (game.state !== "run" || game.paused === paused) return;
  game.paused = paused;
  hud.setPaused(paused);
  if (paused) audio.suspend();
  else audio.resume();
}

export function bindVisibility(app: App): void {
  const { game, audio } = app;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      setPaused(app, true);
      audio.suspend();
    } else if (!game.paused) {
      audio.resume();
    }
  });
}

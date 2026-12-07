import { ShootingStars } from "../effects/shooting-stars";
import { Streaks } from "../effects/streaks";
import { Trail } from "../effects/trail";
import type { App } from "./app";
import { handleEvents } from "./events";

const SIM_STEP = 1 / 120;
const MAX_FRAME = 0.1;

export function startLoop(app: App): void {
  const { game, audio, particles, hud } = app;
  const trail = new Trail();
  const streaks = new Streaks();
  const stars = new ShootingStars();
  let acc = 0;
  let last = performance.now();

  const frame = (now: number): void => {
    const dt = Math.min(MAX_FRAME, (now - last) / 1000);
    last = now;
    const time = now / 1000;
    requestAnimationFrame(frame);
    if (game.paused || app.glLost) return;

    const renderer = app.renderer;
    game.spawnX = renderer.viewW + 2;
    game.beat = audio.beat(game.time);
    acc += dt;
    while (acc >= SIM_STEP) {
      game.update(SIM_STEP);
      acc -= SIM_STEP;
    }

    handleEvents(app, time);

    if (game.state === "run") {
      trail.emit(particles, game, dt);
      streaks.emit(particles, game.speed, renderer.viewW, dt);
    }
    stars.update(particles, renderer.viewW, dt);
    particles.update(dt);
    renderer.render(game, particles, time, acc);
    hud.update(game);
  };
  requestAnimationFrame(frame);
}

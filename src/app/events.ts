import { burst, groundPuff, sparkle } from "../effects/bursts";
import { PLAYER_H, PLAYER_X } from "../game/constants";
import type { App } from "./app";

export function handleEvents(app: App, time: number): void {
  const { game, audio, particles, renderer, hud } = app;
  const sfx = audio.sfx;
  const cy = game.player.y + PLAYER_H / 2;

  for (const ev of game.events) {
    switch (ev) {
      case "start":
        particles.clear();
        renderer.clearGhosts();
        break;
      case "jump":
        sfx.jump();
        groundPuff(particles, 6, 1);
        break;
      case "jump2":
        sfx.jump2();
        sparkle(particles, PLAYER_X, cy, 10, 0.4, 0.95, 1);
        renderer.addRipple(PLAYER_X, cy, 0.25, time);
        break;
      case "land":
        sfx.land();
        groundPuff(particles, 10, 0.5);
        break;
      case "dive":
        sfx.dive();
        break;
      case "orb":
        sfx.orb(game.combo);
        sparkle(particles, PLAYER_X, cy, 8, 1, 0.85, 0.3);
        break;
      case "shield":
        sfx.shieldGet();
        sparkle(particles, PLAYER_X, cy, 16, 0.35, 1, 0.6);
        break;
      case "shieldbreak":
        sfx.shieldBreak();
        burst(particles, PLAYER_X, cy, 30, 0.2);
        renderer.addRipple(PLAYER_X, cy, 0.6, time);
        break;
      case "nearmiss":
        sfx.nearMiss();
        sparkle(particles, PLAYER_X + 0.5, cy, 6, 1, 1, 0.6);
        break;
      case "milestone":
        sfx.milestone();
        hud.toast(`${game.score - (game.score % 500)}`);
        break;
      case "biome":
        hud.toast(`sector ${game.biome + 1}`);
        break;
      case "newbest":
        hud.toast("new best");
        break;
      case "death":
      case "fall":
        if (ev === "fall") sfx.fall();
        else sfx.death();
        burst(particles, PLAYER_X, Math.max(cy, -0.5), 80, 0.6);
        renderer.addRipple(PLAYER_X, Math.max(cy, 0), 0.9, time);
        hud.showDeath(ev === "fall" ? "lost in the void" : "wrecked", game);
        break;
    }
  }
  game.events.length = 0;
}

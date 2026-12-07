import { PLAYER_H, PLAYER_W, PLAYER_X } from "../game/constants";
import type { Game } from "../game/game";
import { hueRotate } from "../gfx/color";
import type { Particles } from "../particles/particles";

export class Trail {
  private acc = 0;

  emit(particles: Particles, game: Game, dt: number): void {
    this.acc += dt * 80;
    const p = game.player;
    const c = hueRotate([0.3, 0.95, 1, 1], game.hue);
    while (this.acc >= 1) {
      this.acc--;
      const s = 0.1 + Math.random() * 0.08;
      particles.add(
        PLAYER_X - PLAYER_W * 0.4,
        p.y + PLAYER_H * (0.2 + Math.random() * 0.6),
        -game.speed * (0.4 + Math.random() * 0.3),
        (Math.random() - 0.5) * 1.2,
        0.35 + Math.random() * 0.3,
        s,
        s,
        c[0],
        c[1],
        c[2],
      );
    }
  }
}

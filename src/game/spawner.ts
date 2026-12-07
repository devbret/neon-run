import type { Game } from "./game";
import { shieldOrb, spawnOrbs } from "./orbs";
import { pickPattern } from "./patterns";
import { Placer } from "./placer";

function spawnPattern(g: Game): number {
  const placer = new Placer(g.obstacles, g.pits, g.spawnX);
  pickPattern(g.dist)(placer, g.speed);
  const gap = Math.max(4.5, g.speed * (0.85 + Math.random() * 0.55));
  if (Math.random() < 0.55)
    spawnOrbs(g.orbs, g.spawnX + placer.width + gap * 0.45);
  return placer.width + gap;
}

export class Spawner {
  private nextGap = 14;
  private nextShieldAt = 400;

  reset(): void {
    this.nextGap = 14;
    this.nextShieldAt = 400 + Math.random() * 200;
  }

  update(g: Game, dx: number): void {
    this.nextGap -= dx;
    if (this.nextGap <= 0) this.nextGap = spawnPattern(g);

    if (g.dist > this.nextShieldAt) {
      g.orbs.push(shieldOrb(g.spawnX));
      this.nextShieldAt += 450 + Math.random() * 250;
    }
  }
}

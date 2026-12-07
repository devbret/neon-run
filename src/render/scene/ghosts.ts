import { PLAYER_X } from "../../game/constants";
import type { ShapeBatch } from "../../gfx/batch";
import type { Color } from "../../gfx/color";

interface Ghost {
  y: number;
  angle: number;
  w: number;
  h: number;
  scroll: number;
}

export class GhostTrail {
  private ghosts: Ghost[] = [];

  push(ghost: Ghost): void {
    this.ghosts.push(ghost);
    if (this.ghosts.length > 40) this.ghosts.shift();
  }

  clear(): void {
    this.ghosts.length = 0;
  }

  draw(b: ShapeBatch, cyan: Color, scrollNow: number): void {
    const n = this.ghosts.length;
    for (let k = 1; k <= 5; k++) {
      const idx = n - 1 - k * 3;
      if (idx < 0) break;
      const g = this.ghosts[idx];
      const gx = PLAYER_X - (scrollNow - g.scroll);
      const alpha = 0.14 * (1 - k / 6);
      b.rquad(gx, g.y + g.h / 2, g.w, g.h, g.angle, [
        cyan[0],
        cyan[1],
        cyan[2],
        alpha,
      ]);
    }
  }
}

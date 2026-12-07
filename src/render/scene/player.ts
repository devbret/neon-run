import { PLAYER_H, PLAYER_W, PLAYER_X } from "../../game/constants";
import type { Game } from "../../game/game";
import type { ShapeBatch } from "../../gfx/batch";
import type { Color } from "../../gfx/color";
import { WHITE } from "../palette";
import type { GhostTrail } from "./ghosts";

export function drawPlayer(
  b: ShapeBatch,
  game: Game,
  time: number,
  cyan: Color,
  ext: number,
  ghosts: GhostTrail,
): void {
  const p = game.player;
  let py = p.y;
  let angle = p.angle;
  if (!p.grounded) {
    py += p.vy * ext;
    angle -= 5.5 * ext;
    if (p.y >= 0 && py < 0) py = 0;
  }
  let scaleX = 1 + p.squash * 0.9;
  let scaleY = 1 - p.squash;
  if (!p.grounded) {
    const stretch = Math.min(0.35, Math.abs(p.vy) * 0.018);
    scaleY = 1 + stretch;
    scaleX = 1 - stretch * 0.5;
  }
  const w = PLAYER_W * scaleX;
  const h = PLAYER_H * scaleY;
  const cy = py + h / 2;

  if (game.state === "run") {
    ghosts.push({
      y: py,
      angle,
      w,
      h,
      scroll: game.scroll + game.speed * ext,
    });
  }

  if (game.invuln > 0 && Math.floor(time * 18) % 2 === 0) return;

  b.rquad(PLAYER_X, cy, w, h, angle, cyan);
  b.rquad(PLAYER_X, cy, w * 0.55, h * 0.55, angle, WHITE);

  if (game.shield) {
    const ringA = time * 1.8;
    const side = 1.25;
    for (let i = 0; i < 4; i++) {
      const a = ringA + (i * Math.PI) / 2;
      b.rquad(
        PLAYER_X + (Math.cos(a) * side) / 2,
        cy + (Math.sin(a) * side) / 2,
        0.05,
        side,
        a,
        [0.35, 1, 0.6, 0.85],
      );
    }
  }
}

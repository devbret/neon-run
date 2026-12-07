import { PLAYER_H, PLAYER_W, PLAYER_X } from "./constants";
import type { Game } from "./game";
import { beamOn } from "./laser";

const NEAR_MISS_MARGIN = 0.45;
const PX = PLAYER_X - PLAYER_W * 0.42;
const PW = PLAYER_W * 0.84;
const PH = PLAYER_H * 0.92;

export function collide(g: Game): boolean {
  const py = g.player.y + 0.02;
  for (let i = g.obstacles.length - 1; i >= 0; i--) {
    const o = g.obstacles[i];
    let ox = o.x;
    let ow = o.w;
    let oy = o.y;
    let oh = o.h;
    if (o.kind === "spike") {
      ox += o.w * 0.3;
      ow = o.w * 0.4;
      oh = o.h * 0.8;
    } else if (o.kind === "drone") {
      ox += 0.07;
      ow = 0.6;
      oy = o.y - 0.3;
      oh = 0.6;
    } else if (o.kind === "laser" && !beamOn(g.beat, o)) {
      continue;
    }

    const xOverlap = PX < ox + ow && PX + PW > ox;
    if (xOverlap) {
      if (py < oy + oh && py + PH > oy) {
        if (g.invuln > 0) continue;
        if (g.shield) {
          g.shield = false;
          g.invuln = 1;
          g.shake = Math.max(g.shake, 0.5);
          if (o.kind !== "laser") g.obstacles.splice(i, 1);
          g.events.push("shieldbreak");
          continue;
        }
        return true;
      }
      if (o.kind !== "laser") {
        const clear = py >= oy + oh ? py - (oy + oh) : oy - (py + PH);
        o.minClear = Math.min(o.minClear ?? Infinity, clear);
      }
    } else if (!o.passed && o.x + o.w < PX) {
      o.passed = true;
      if ((o.minClear ?? Infinity) < NEAR_MISS_MARGIN) {
        g.bonus += 25 * g.combo;
        g.events.push("nearmiss");
      }
    }
  }
  return false;
}

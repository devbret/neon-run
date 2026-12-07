import type { Orb } from "../../game/types";
import type { ShapeBatch } from "../../gfx/batch";
import { DARK, GOLD, GREEN, WHITE } from "../palette";

export function drawOrbs(b: ShapeBatch, orbs: Orb[], time: number): void {
  for (const o of orbs) {
    const spin = time * 3 + o.phase;
    if (o.kind === "shield") {
      const oy = o.y + Math.sin(time * 2 + o.phase) * 0.15;
      b.rquad(o.x, oy, 0.5, 0.5, spin * 0.7, GREEN);
      b.rquad(o.x, oy, 0.36, 0.36, spin * 0.7, DARK);
      b.rquad(o.x, oy, 0.16, 0.16, -spin, [0.7, 1, 0.8, 1]);
    } else {
      b.rquad(o.x, o.y, 0.3, 0.3, spin, GOLD);
      b.rquad(o.x, o.y, 0.15, 0.15, spin, WHITE);
    }
  }
}

import type { Pit } from "../../game/types";
import type { ShapeBatch } from "../../gfx/batch";
import type { Color } from "../../gfx/color";
import { VOID, WHITE } from "../palette";
import { VIEW_Y0 } from "../view";

export function drawGround(
  b: ShapeBatch,
  pits: Pit[],
  vw: number,
  pink: Color,
): void {
  for (const g of pits) {
    b.quad(g.x, VIEW_Y0, g.w, -VIEW_Y0 + 0.02, VOID);
  }
  let xs = 0;
  for (const g of pits) {
    const gx = Math.max(0, g.x);
    const ge = Math.min(vw, g.x + g.w);
    if (ge <= 0 || gx >= vw) continue;
    if (gx > xs) {
      b.quad(xs, -0.07, gx - xs, 0.12, pink);
      b.quad(xs, -0.025, gx - xs, 0.05, WHITE);
    }
    xs = Math.max(xs, ge);
  }
  if (xs < vw) {
    b.quad(xs, -0.07, vw - xs, 0.12, pink);
    b.quad(xs, -0.025, vw - xs, 0.05, WHITE);
  }
  for (const g of pits) {
    b.quad(g.x - 0.06, -0.6, 0.08, 0.66, pink);
    b.quad(g.x + g.w - 0.02, -0.6, 0.08, 0.66, pink);
  }
}

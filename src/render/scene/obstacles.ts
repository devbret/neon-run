import { LASER_H } from "../../game/constants";
import type { Game } from "../../game/game";
import { beamOn, beamWarming } from "../../game/laser";
import type { Obstacle } from "../../game/types";
import type { ShapeBatch } from "../../gfx/batch";
import { type Color, hueRotate } from "../../gfx/color";
import { DARK, RED, WHITE } from "../palette";

export function drawObstacle(
  b: ShapeBatch,
  o: Obstacle,
  game: Game,
  time: number,
  pink: Color,
): void {
  if (o.kind === "spike") {
    b.tri(o.x, 0, o.x + o.w, 0, o.x + o.w / 2, o.h, pink);
    b.tri(o.x + 0.16, 0, o.x + o.w - 0.16, 0, o.x + o.w / 2, o.h - 0.24, DARK);
  } else if (o.kind === "drone") {
    const cx = o.x + o.w / 2;
    b.rquad(cx, o.y, 0.8, 0.8, Math.PI / 4, pink);
    b.rquad(cx, o.y, 0.62, 0.62, Math.PI / 4, DARK);
    const blink = game.beat - Math.floor(game.beat) < 0.5;
    b.rquad(cx, o.y, 0.2, 0.2, Math.PI / 4 + time * 2, blink ? WHITE : pink);
  } else if (o.kind === "laser") {
    const cx = o.x + o.w / 2;
    const red = hueRotate(RED, game.hue);
    b.rquad(cx, 0.16, 0.34, 0.34, Math.PI / 4, pink);
    b.rquad(cx, 0.16, 0.2, 0.2, Math.PI / 4, DARK);
    b.rquad(cx, LASER_H, 0.34, 0.34, Math.PI / 4, pink);
    b.rquad(cx, LASER_H, 0.2, 0.2, Math.PI / 4, DARK);
    if (beamOn(game.beat, o)) {
      b.quad(cx - 0.14, 0, 0.28, LASER_H, [red[0], red[1], red[2], 0.85]);
      b.quad(cx - 0.05, 0, 0.1, LASER_H, WHITE);
    } else if (beamWarming(game.beat, o)) {
      const flick = 0.25 + 0.3 * (game.beat * 4 - Math.floor(game.beat * 4));
      b.quad(cx - 0.03, 0, 0.06, LASER_H, [red[0], red[1], red[2], flick]);
    }
  } else {
    b.quad(o.x, o.y, o.w, o.h, pink);
    b.quad(o.x + 0.08, o.y + 0.08, o.w - 0.16, o.h - 0.16, DARK);
  }
}

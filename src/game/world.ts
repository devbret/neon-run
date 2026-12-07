import { PLAYER_X } from "./constants";
import type { Game } from "./game";
import type { Pit } from "./types";

export const overPit = (pits: Pit[]): boolean =>
  pits.some((g) => PLAYER_X > g.x && PLAYER_X < g.x + g.w);

export function scrollWorld(g: Game, dx: number): void {
  const { obstacles, pits, orbs } = g;
  for (const o of obstacles) {
    o.x -= dx;
    if (o.kind === "drone") {
      o.y =
        (o.baseY ?? 1.3) +
        Math.sin(g.time * 3 + (o.phase ?? 0)) * (o.amp ?? 0.55);
    }
  }
  for (const p of pits) p.x -= dx;
  for (const o of orbs) o.x -= dx;
  while (obstacles.length > 0 && obstacles[0].x + obstacles[0].w < -2)
    obstacles.shift();
  while (pits.length > 0 && pits[0].x + pits[0].w < -2) pits.shift();
  while (orbs.length > 0 && orbs[0].x < -2) orbs.shift();
}

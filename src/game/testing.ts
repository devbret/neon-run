import { Game } from "./game";

export const STEP = 1 / 120;

export function makeGame(): Game {
  const g = new Game();
  g.reset();
  g.events.length = 0;
  return g;
}

export function clearWorld(g: Game): void {
  g.obstacles.length = 0;
  g.pits.length = 0;
  g.orbs.length = 0;
}

export function sim(g: Game, seconds: number): void {
  const steps = Math.round(seconds / STEP);
  for (let i = 0; i < steps; i++) g.update(STEP);
}

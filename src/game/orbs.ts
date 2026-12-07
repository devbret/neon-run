import { PLAYER_H, PLAYER_X } from "./constants";
import type { Orb } from "./types";

const scoreOrb = (x: number, y: number): Orb => ({
  x,
  y,
  kind: "score",
  phase: Math.random() * 7,
});

export const shieldOrb = (x: number): Orb => ({
  x,
  y: 1.7,
  kind: "shield",
  phase: Math.random() * 7,
});

export function spawnOrbs(orbs: Orb[], cx: number): void {
  const roll = Math.random();
  if (roll < 0.5) {
    const hmax = 1.4 + Math.random() * 1.2;
    const span = 3.2;
    for (let i = 0; i < 5; i++) {
      const t = i / 4;
      orbs.push(
        scoreOrb(cx - span / 2 + span * t, 0.4 + hmax * 4 * t * (1 - t)),
      );
    }
  } else if (roll < 0.8) {
    for (let i = 0; i < 3; i++) orbs.push(scoreOrb(cx + (i - 1) * 0.8, 0.55));
  } else {
    for (let i = 0; i < 4; i++) orbs.push(scoreOrb(cx + (i - 1.5) * 0.8, 2.3));
  }
}

export const touchesOrb = (o: Orb, playerY: number): boolean =>
  Math.abs(o.x - PLAYER_X) < 0.55 &&
  Math.abs(o.y - (playerY + PLAYER_H / 2)) < 0.6;

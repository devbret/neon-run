import { PLAYER_X } from "../game/constants";
import type { Particles } from "../particles/particles";

export function groundPuff(particles: Particles, n: number, up: number): void {
  for (let i = 0; i < n; i++) {
    const dir = Math.random() < 0.5 ? -1 : 1;
    const s = 0.07 + Math.random() * 0.06;
    particles.add(
      PLAYER_X + dir * 0.3,
      0.05,
      dir * (1 + Math.random() * 3),
      up * (0.5 + Math.random() * 1.5),
      0.3 + Math.random() * 0.25,
      s,
      s,
      1,
      0.5,
      0.9,
      10,
      0.4,
    );
  }
}

export function burst(
  particles: Particles,
  cx: number,
  cy: number,
  n: number,
  cyanRatio: number,
): void {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 12;
    const cyan = Math.random() < cyanRatio;
    const s = 0.08 + Math.random() * 0.14;
    particles.add(
      cx,
      cy,
      Math.cos(a) * speed,
      Math.sin(a) * speed + 3,
      0.5 + Math.random() * 0.9,
      s,
      s,
      cyan ? 0.3 : 1,
      cyan ? 0.95 : 0.3,
      cyan ? 1 : 0.7,
      22,
      0.9,
    );
  }
}

export function sparkle(
  particles: Particles,
  cx: number,
  cy: number,
  n: number,
  r: number,
  g: number,
  b: number,
): void {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 4;
    const s = 0.05 + Math.random() * 0.07;
    particles.add(
      cx,
      cy,
      Math.cos(a) * speed,
      Math.sin(a) * speed,
      0.3 + Math.random() * 0.4,
      s,
      s,
      r,
      g,
      b,
      4,
      0.5,
    );
  }
}

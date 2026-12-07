import type { ShapeBatch } from "../gfx/batch";
import type { Color } from "../gfx/color";

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  w: number;
  h: number;
  r: number;
  g: number;
  b: number;
  grav: number;
  drag: number;
  rot: number;
}

export function moveParticle(p: Particle, dt: number): void {
  if (p.drag !== 1) {
    const k = p.drag ** dt;
    p.vx *= k;
    p.vy *= k;
  }
  p.vy -= p.grav * dt;
  p.x += p.vx * dt;
  p.y += p.vy * dt;
}

export function drawParticle(batch: ShapeBatch, p: Particle): void {
  const t = p.life / p.maxLife;
  const s = 0.4 + 0.6 * t;
  const c: Color = [p.r, p.g, p.b, t * 0.9];
  if (p.rot !== 0) {
    batch.rquad(p.x, p.y, p.w * s, p.h * s, p.rot, c);
  } else {
    batch.quad(p.x - (p.w * s) / 2, p.y - (p.h * s) / 2, p.w * s, p.h * s, c);
  }
}

import type { ShapeBatch } from "../gfx/batch";
import { drawParticle, moveParticle, type Particle } from "./particle";

const MAX_PARTICLES = 4000;

export class Particles {
  private pool: Particle[] = [];

  add(
    x: number,
    y: number,
    vx: number,
    vy: number,
    life: number,
    w: number,
    h: number,
    r: number,
    g: number,
    b: number,
    grav = 0,
    drag = 1,
    rot = 0,
  ): void {
    if (this.pool.length >= MAX_PARTICLES) return;
    this.pool.push({
      x,
      y,
      vx,
      vy,
      life,
      maxLife: life,
      w,
      h,
      r,
      g,
      b,
      grav,
      drag,
      rot,
    });
  }

  clear(): void {
    this.pool.length = 0;
  }

  update(dt: number): void {
    const pool = this.pool;
    for (let i = pool.length - 1; i >= 0; i--) {
      const p = pool[i];
      p.life -= dt;
      if (p.life <= 0) {
        pool[i] = pool[pool.length - 1];
        pool.pop();
        continue;
      }
      moveParticle(p, dt);
    }
  }

  draw(batch: ShapeBatch): void {
    for (const p of this.pool) drawParticle(batch, p);
  }
}

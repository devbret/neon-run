import type { Particles } from "../particles/particles";

export class ShootingStars {
  private next = 4;

  update(particles: Particles, viewW: number, dt: number): void {
    this.next -= dt;
    if (this.next > 0) return;
    this.next = 5 + Math.random() * 9;
    const vx = -7 - Math.random() * 3;
    const vy = -2.5;
    particles.add(
      viewW * (0.3 + Math.random() * 0.7),
      5 + Math.random() * 1.3,
      vx,
      vy,
      1.4,
      1.1,
      0.03,
      1,
      1,
      1,
      0,
      1,
      Math.atan2(vy, vx),
    );
  }
}

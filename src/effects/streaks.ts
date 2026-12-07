import type { Particles } from "../particles/particles";

export class Streaks {
  private acc = 0;

  emit(particles: Particles, speed: number, viewW: number, dt: number): void {
    if (speed < 10.5) return;
    this.acc += (speed - 10) * dt * 2.2;
    while (this.acc >= 1) {
      this.acc--;
      particles.add(
        viewW + 1.5,
        0.2 + Math.random() * 5.8,
        -(speed * 2.2 + Math.random() * 6),
        0,
        0.5,
        1.6,
        0.025,
        0.8,
        0.95,
        1,
      );
    }
  }
}

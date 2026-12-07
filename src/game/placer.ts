import { LASER_H } from "./constants";
import type { Obstacle, Pit } from "./types";

export class Placer {
  width = 1;

  private readonly obstacles: Obstacle[];
  private readonly pits: Pit[];
  private readonly x: number;

  constructor(obstacles: Obstacle[], pits: Pit[], x: number) {
    this.obstacles = obstacles;
    this.pits = pits;
    this.x = x;
  }

  spike(off = 0): void {
    this.obstacles.push({
      kind: "spike",
      x: this.x + off,
      y: 0,
      w: 0.85,
      h: 0.95,
    });
    this.claim(off + 0.85);
  }

  block(): void {
    this.obstacles.push({
      kind: "block",
      x: this.x,
      y: 0,
      w: 0.95,
      h: 1.3 + Math.random() * 0.4,
    });
    this.claim(0.95);
  }

  bar(off = 0): void {
    this.obstacles.push({
      kind: "bar",
      x: this.x + off,
      y: 1.65,
      w: 2.4,
      h: 0.45,
    });
    this.claim(off + 2.4);
  }

  pit(w: number, off = 0): void {
    this.pits.push({ x: this.x + off, w });
    this.claim(off + w);
  }

  drone(off = 0): void {
    this.obstacles.push({
      kind: "drone",
      x: this.x + off,
      y: 1.3,
      w: 0.75,
      h: 0.6,
      baseY: 1.1 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      amp: 0.55,
    });
    this.claim(off + 0.75);
  }

  laser(): void {
    this.obstacles.push({
      kind: "laser",
      x: this.x,
      y: 0,
      w: 0.16,
      h: LASER_H,
      phase: Math.random() < 0.5 ? 0 : 1,
    });
    this.claim(0.16);
  }

  private claim(w: number): void {
    this.width = Math.max(this.width, w);
  }
}

import type { Placer } from "./placer";

export type Pattern = (p: Placer, speed: number) => void;

const PATTERNS: { after: number; place: Pattern }[] = [
  { after: -Infinity, place: (p) => p.spike() },
  { after: 50, place: (p) => p.block() },
  {
    after: 110,
    place: (p) => {
      p.spike();
      p.spike(1.05);
    },
  },
  { after: 170, place: (p) => p.bar() },
  {
    after: 230,
    place: (p, speed) =>
      p.pit(
        2.4 + Math.random() * Math.max(0, Math.min(1.8, speed * 0.32 - 2.4)),
      ),
  },
  { after: 300, place: (p) => p.drone() },
  {
    after: 360,
    place: (p) => {
      p.spike();
      p.bar(3.2);
    },
  },
  { after: 430, place: (p) => p.laser() },
  {
    after: 500,
    place: (p) => {
      p.spike();
      p.spike(1.0);
      p.spike(2.0);
    },
  },
  {
    after: 580,
    place: (p) => {
      p.pit(2.6);
      p.spike(3.4);
    },
  },
  {
    after: 660,
    place: (p) => {
      p.drone();
      p.drone(1.9);
    },
  },
];

export function pickPattern(dist: number): Pattern {
  const unlocked = PATTERNS.filter((p) => dist > p.after);
  return unlocked[Math.floor(Math.random() * unlocked.length)].place;
}

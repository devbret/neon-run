import type { Obstacle } from "./types";

const cycle = (beat: number, o: Obstacle): number => {
  const b = (beat + (o.phase ?? 0)) / 2;
  return b - Math.floor(b);
};

export const beamOn = (beat: number, o: Obstacle): boolean =>
  cycle(beat, o) < 0.5;

export const beamWarming = (beat: number, o: Obstacle): boolean =>
  cycle(beat, o) > 0.82;

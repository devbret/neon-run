export type GameState = "menu" | "run" | "dead";
export type GameEvent =
  | "start"
  | "jump"
  | "jump2"
  | "land"
  | "dive"
  | "death"
  | "fall"
  | "orb"
  | "shield"
  | "shieldbreak"
  | "nearmiss"
  | "milestone"
  | "biome"
  | "newbest";

export type ObstacleKind = "spike" | "block" | "bar" | "drone" | "laser";
export interface Obstacle {
  kind: ObstacleKind;
  x: number;
  y: number;
  w: number;
  h: number;
  baseY?: number;
  phase?: number;
  amp?: number;
  passed?: boolean;
  minClear?: number;
}
export interface Pit {
  x: number;
  w: number;
}
export interface Orb {
  x: number;
  y: number;
  kind: "score" | "shield";
  phase: number;
}

export interface Player {
  y: number;
  vy: number;
  grounded: boolean;
  jumpsLeft: number;
  angle: number;
  squash: number;
  coyote: number;
  jumpBuf: number;
}

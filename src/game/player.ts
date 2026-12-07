import type { GameEvent, Player } from "./types";

const GRAVITY = 42;
const JUMP_V = 13.5;
const JUMP_V2 = 12;
const JUMP_CUT = 5;
const DIVE_V = -20;
const COYOTE_TIME = 0.09;
const JUMP_BUFFER = 0.11;

export const createPlayer = (): Player => ({
  y: 0,
  vy: 0,
  grounded: true,
  jumpsLeft: 1,
  angle: 0,
  squash: 0,
  coyote: 0,
  jumpBuf: 0,
});

function jump(p: Player, events: GameEvent[]): void {
  p.vy = JUMP_V;
  p.grounded = false;
  p.jumpsLeft = 1;
  p.coyote = 0;
  events.push("jump");
}

export function pressJump(p: Player, events: GameEvent[]): void {
  if (p.grounded || p.coyote > 0) {
    jump(p, events);
  } else if (p.jumpsLeft > 0) {
    p.vy = JUMP_V2;
    p.jumpsLeft--;
    events.push("jump2");
  } else {
    p.jumpBuf = JUMP_BUFFER;
  }
}

export function releaseJump(p: Player): void {
  if (p.vy > JUMP_CUT) p.vy = JUMP_CUT;
}

export function startDive(p: Player, events: GameEvent[]): void {
  if (p.grounded) return;
  p.vy = Math.min(p.vy, DIVE_V);
  p.jumpBuf = 0;
  events.push("dive");
}

export function stepPlayer(
  p: Player,
  dt: number,
  overPit: boolean,
  events: GameEvent[],
): boolean {
  if (p.grounded && overPit) {
    p.grounded = false;
    p.vy = 0;
    p.coyote = COYOTE_TIME;
  }
  if (!p.grounded) {
    p.coyote = Math.max(0, p.coyote - dt);
    p.vy -= GRAVITY * dt;
    p.y += p.vy * dt;
    p.angle -= 5.5 * dt;
    if (p.vy <= 0 && p.y <= 0 && !overPit) {
      p.y = 0;
      p.vy = 0;
      p.grounded = true;
      p.jumpsLeft = 1;
      p.angle = 0;
      p.squash = 0.4;
      events.push("land");
      if (p.jumpBuf > 0) {
        p.jumpBuf = 0;
        jump(p, events);
      }
    }
    if (p.y < -1.4) return true;
  }
  p.jumpBuf = Math.max(0, p.jumpBuf - dt);
  p.squash *= Math.exp(-9 * dt);
  return false;
}

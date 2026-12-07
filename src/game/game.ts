import { biomeAt, stepHue } from "./biome";
import { collide } from "./collisions";
import { touchesOrb } from "./orbs";
import {
  createPlayer,
  pressJump,
  releaseJump,
  startDive,
  stepPlayer,
} from "./player";
import { Spawner } from "./spawner";
import { loadBest, saveBest } from "./storage";
import type { GameEvent, GameState, Obstacle, Orb, Pit, Player } from "./types";
import { overPit, scrollWorld } from "./world";

const BASE_SPEED = 7;
const MAX_SPEED = 17;
const SPEED_RAMP = 0.14;
const RESTART_LOCKOUT = 0.5;
const COMBO_WINDOW = 3.5;
const COMBO_MAX = 8;

export class Game {
  state: GameState = "menu";
  time = 0;
  speed = BASE_SPEED;
  dist = 0;
  bonus = 0;
  scroll = 0;
  best = loadBest();
  combo = 1;
  shield = false;
  invuln = 0;
  hue = 0;
  biome = 0;
  beat = 0;
  paused = false;
  player: Player = createPlayer();
  obstacles: Obstacle[] = [];
  pits: Pit[] = [];
  orbs: Orb[] = [];
  spawnX = 22;
  shake = 0;
  flash = 0;
  readonly events: GameEvent[] = [];

  private readonly spawner = new Spawner();
  private diedAt = -1;
  private comboT = 0;
  private milestone = 500;
  private announcedBest = false;

  get score(): number {
    return Math.floor(this.dist + this.bonus);
  }

  reset(): void {
    this.state = "run";
    this.speed = BASE_SPEED;
    this.dist = 0;
    this.bonus = 0;
    this.combo = 1;
    this.comboT = 0;
    this.shield = false;
    this.invuln = 0;
    this.biome = 0;
    this.obstacles.length = 0;
    this.pits.length = 0;
    this.orbs.length = 0;
    this.spawner.reset();
    this.milestone = 500;
    this.announcedBest = false;
    this.player = createPlayer();
    this.events.push("start");
  }

  jumpPress(): void {
    if (this.state === "menu") {
      this.reset();
      return;
    }
    if (this.state === "dead") {
      if (this.time - this.diedAt > RESTART_LOCKOUT) this.reset();
      return;
    }
    pressJump(this.player, this.events);
  }

  jumpRelease(): void {
    if (this.state === "run") releaseJump(this.player);
  }

  dive(): void {
    if (this.state === "run") startDive(this.player, this.events);
  }

  update(dt: number): void {
    this.time += dt;
    this.shake *= Math.exp(-7 * dt);
    this.flash *= Math.exp(-4 * dt);
    this.invuln = Math.max(0, this.invuln - dt);
    this.hue = stepHue(this.hue, this.biome, dt);

    if (this.state !== "run") {
      if (this.state === "menu") this.scroll += dt * 1.6;
      return;
    }

    this.speed = Math.min(MAX_SPEED, this.speed + SPEED_RAMP * dt);
    const dx = this.speed * dt;
    this.dist += dx;
    this.scroll += dx;

    if (this.combo > 1) {
      this.comboT -= dt;
      if (this.comboT <= 0) this.combo = 1;
    }

    const biome = biomeAt(this.dist);
    if (biome !== this.biome) {
      this.biome = biome;
      this.events.push("biome");
    }

    if (stepPlayer(this.player, dt, overPit(this.pits), this.events)) {
      this.die("fall");
      return;
    }

    scrollWorld(this, dx);
    this.spawner.update(this, dx);
    this.collectOrbs();

    if (collide(this)) {
      this.die("death");
      return;
    }

    this.announce();
  }

  private collectOrbs(): void {
    for (let i = this.orbs.length - 1; i >= 0; i--) {
      const o = this.orbs[i];
      if (!touchesOrb(o, this.player.y)) continue;
      if (o.kind === "shield") {
        this.shield = true;
        this.events.push("shield");
      } else {
        this.bonus += 10 * this.combo;
        this.combo = Math.min(COMBO_MAX, this.combo + 1);
        this.comboT = COMBO_WINDOW;
        this.events.push("orb");
      }
      this.orbs.splice(i, 1);
    }
  }

  private announce(): void {
    if (this.score >= this.milestone) {
      this.events.push("milestone");
      this.milestone += 500;
    }
    if (!this.announcedBest && this.best > 0 && this.score > this.best) {
      this.announcedBest = true;
      this.events.push("newbest");
    }
  }

  private die(kind: "death" | "fall"): void {
    this.state = "dead";
    this.shake = 1;
    this.flash = 0.9;
    this.diedAt = this.time;
    this.events.push(kind);
    if (this.score > this.best) {
      this.best = this.score;
      saveBest(this.best);
    }
  }
}

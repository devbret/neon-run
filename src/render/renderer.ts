import type { Game } from "../game/game";
import { ShapeBatch, type View } from "../gfx/batch";
import { hueRotate } from "../gfx/color";
import type { Particles } from "../particles/particles";
import { Background } from "./background";
import { CYAN, PINK } from "./palette";
import { PostFx } from "./postfx";
import { Ripples } from "./ripples";
import { GhostTrail } from "./scene/ghosts";
import { drawGround } from "./scene/ground";
import { drawObstacle } from "./scene/obstacles";
import { drawOrbs } from "./scene/orbs";
import { drawPlayer } from "./scene/player";
import { VIEW_H, VIEW_Y0 } from "./view";

export class Renderer {
  private gl: WebGL2RenderingContext;
  private batch: ShapeBatch;
  private background: Background;
  private post: PostFx;
  private w = 0;
  private h = 0;
  private ghosts = new GhostTrail();
  private ripples = new Ripples();

  constructor(gl: WebGL2RenderingContext) {
    this.gl = gl;
    this.batch = new ShapeBatch(gl);
    this.background = new Background(gl);
    this.post = new PostFx(gl);
  }

  get viewW(): number {
    return this.h > 0 ? VIEW_H * (this.w / this.h) : 16;
  }

  resize(w: number, h: number): void {
    if (w === this.w && h === this.h) return;
    this.w = w;
    this.h = h;
    this.post.resize(w, h);
  }

  addRipple(wx: number, wy: number, strength: number, time: number): void {
    this.ripples.add(wx / this.viewW, (wy - VIEW_Y0) / VIEW_H, time, strength);
  }

  clearGhosts(): void {
    this.ghosts.clear();
  }

  render(game: Game, particles: Particles, time: number, lookAhead = 0): void {
    if (this.w === 0) return;
    const gl = this.gl;
    const b = this.batch;

    const run = game.state === "run";
    const ext = run ? lookAhead : 0;
    const scrollNow =
      game.scroll +
      (run ? game.speed : game.state === "menu" ? 1.6 : 0) * lookAhead;

    const pink = hueRotate(PINK, game.hue);
    const cyan = hueRotate(CYAN, game.hue);

    this.post.begin();
    gl.disable(gl.BLEND);
    this.background.draw(time, scrollNow, this.w / this.h, game.beat, game.hue);

    const vw = this.viewW;
    const shakeX = (Math.random() - 0.5) * game.shake * 0.3;
    const shakeY = (Math.random() - 0.5) * game.shake * 0.3;
    const sx = 2 / vw;
    const sy = 2 / VIEW_H;
    const view: View = [sx, sy, -shakeX * sx - 1, -(VIEW_Y0 + shakeY) * sy - 1];

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const xoff = -game.speed * ext;
    const worldView: View = [sx, sy, view[2] + xoff * sx, view[3]];
    drawGround(b, game.pits, vw - xoff, pink);
    for (const o of game.obstacles) drawObstacle(b, o, game, time, pink);
    drawOrbs(b, game.orbs, time);
    b.flush(worldView);
    if (game.state !== "dead") {
      drawPlayer(b, game, time, cyan, ext, this.ghosts);
    }
    b.flush(view);

    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    if (run) this.ghosts.draw(b, cyan, scrollNow);
    particles.draw(b);
    b.flush(view);
    gl.disable(gl.BLEND);

    this.post.end(time, game.flash, this.ripples.data);
  }
}

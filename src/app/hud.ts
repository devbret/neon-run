import type { Game } from "../game/game";

const el = (id: string): HTMLElement => document.getElementById(id)!;
const pad = (n: number): string => String(n).padStart(4, "0");

export class Hud {
  private readonly score = el("score");
  private readonly best = el("best");
  private readonly combo = el("combo");
  private readonly shield = el("shield-ind");
  private readonly menu = el("menu");
  private readonly dead = el("dead");
  private readonly deadTitle = el("dead-title");
  private readonly final = el("final");
  private readonly paused = el("paused");
  private readonly toastEl = el("toast");
  private toastTimer = 0;

  toast(msg: string): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add("show");
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(
      () => this.toastEl.classList.remove("show"),
      1800,
    );
  }

  setPaused(paused: boolean): void {
    this.paused.style.display = paused ? "" : "none";
  }

  showDeath(title: string, game: Game): void {
    this.deadTitle.textContent = title;
    this.final.textContent = `${game.score} pts · ${Math.floor(game.dist)} m`;
  }

  update(game: Game): void {
    this.score.textContent = pad(game.score);
    this.best.textContent = `best ${pad(game.best)}`;
    this.combo.textContent = game.combo > 1 ? `combo ×${game.combo}` : "";
    this.shield.style.visibility = game.shield ? "visible" : "hidden";
    this.menu.style.display = game.state === "menu" ? "" : "none";
    this.dead.style.display = game.state === "dead" ? "" : "none";
  }
}

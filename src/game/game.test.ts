import { describe, expect, it } from "vitest";
import { PLAYER_X } from "./constants";
import { Game } from "./game";
import { clearWorld, makeGame, STEP, sim } from "./testing";

describe("run lifecycle", () => {
  it("starts a run from the menu on jump press", () => {
    const g = new Game();
    expect(g.state).toBe("menu");
    g.jumpPress();
    expect(g.state).toBe("run");
    expect(g.events).toContain("start");
  });

  it("ignores restart presses during the lockout, then restarts", () => {
    const g = makeGame();
    clearWorld(g);
    g.pits.push({ x: PLAYER_X - 0.5, w: 6 });
    sim(g, 0.6);
    expect(g.state).toBe("dead");
    expect(g.events).toContain("fall");
    g.jumpPress();
    expect(g.state).toBe("dead");
    sim(g, 0.6);
    g.jumpPress();
    expect(g.state).toBe("run");
  });

  it("caps speed at its maximum", () => {
    const g = makeGame();
    g.speed = 17;
    g.update(STEP);
    expect(g.speed).toBeLessThanOrEqual(17);
  });

  it("fires a biome event when crossing a sector boundary", () => {
    const g = makeGame();
    clearWorld(g);
    g.dist = 299.99;
    g.update(STEP);
    expect(g.biome).toBe(1);
    expect(g.events).toContain("biome");
  });
});

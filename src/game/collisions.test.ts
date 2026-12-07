import { describe, expect, it } from "vitest";
import { PLAYER_X } from "./constants";
import { clearWorld, makeGame, sim } from "./testing";

describe("collisions", () => {
  it("dies on a block and records the best score", () => {
    const g = makeGame();
    clearWorld(g);
    g.obstacles.push({ kind: "block", x: PLAYER_X + 3, y: 0, w: 0.95, h: 1.4 });
    sim(g, 1);
    expect(g.state).toBe("dead");
    expect(g.events).toContain("death");
    expect(g.best).toBe(g.score);
  });

  it("a shield absorbs one hit and grants invulnerability", () => {
    const g = makeGame();
    clearWorld(g);
    g.shield = true;
    g.obstacles.push({ kind: "block", x: PLAYER_X + 3, y: 0, w: 0.95, h: 1.4 });
    sim(g, 1);
    expect(g.state).toBe("run");
    expect(g.shield).toBe(false);
    expect(g.invuln).toBeGreaterThan(0);
    expect(g.events).toContain("shieldbreak");
    expect(g.obstacles.some((o) => o.kind === "block")).toBe(false);
  });

  it("a laser kills only while the beam is on", () => {
    const on = makeGame();
    clearWorld(on);
    on.beat = 0;
    on.obstacles.push({
      kind: "laser",
      x: PLAYER_X + 2,
      y: 0,
      w: 0.16,
      h: 3.4,
      phase: 0,
    });
    sim(on, 0.6);
    expect(on.state).toBe("dead");

    const off = makeGame();
    clearWorld(off);
    off.beat = 1;
    off.obstacles.push({
      kind: "laser",
      x: PLAYER_X + 2,
      y: 0,
      w: 0.16,
      h: 3.4,
      phase: 0,
    });
    sim(off, 0.6);
    expect(off.state).toBe("run");
  });

  it("awards a near-miss bonus for a close shave", () => {
    const g = makeGame();
    clearWorld(g);
    g.obstacles.push({ kind: "bar", x: PLAYER_X + 2, y: 1.0, w: 2.4, h: 0.45 });
    sim(g, 1.4);
    expect(g.state).toBe("run");
    expect(g.events).toContain("nearmiss");
    expect(g.bonus).toBe(25);
  });

  it("dies when falling into a pit", () => {
    const g = makeGame();
    clearWorld(g);
    g.pits.push({ x: PLAYER_X - 0.5, w: 5 });
    sim(g, 0.6);
    expect(g.state).toBe("dead");
    expect(g.events).toContain("fall");
  });
});

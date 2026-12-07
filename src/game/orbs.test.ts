import { describe, expect, it } from "vitest";
import { PLAYER_X } from "./constants";
import { clearWorld, makeGame, sim } from "./testing";

describe("orbs", () => {
  it("chains a combo across score orbs", () => {
    const g = makeGame();
    clearWorld(g);
    g.orbs.push({ x: PLAYER_X + 1, y: 0.5, kind: "score", phase: 0 });
    g.orbs.push({ x: PLAYER_X + 2, y: 0.5, kind: "score", phase: 0 });
    sim(g, 0.6);
    expect(g.bonus).toBe(30);
    expect(g.combo).toBe(3);
    expect(g.orbs.length).toBe(0);
  });

  it("grants a shield from a shield orb", () => {
    const g = makeGame();
    clearWorld(g);
    g.orbs.push({ x: PLAYER_X + 1, y: 0.5, kind: "shield", phase: 0 });
    sim(g, 0.4);
    expect(g.shield).toBe(true);
    expect(g.events).toContain("shield");
  });
});

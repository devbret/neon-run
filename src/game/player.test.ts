import { describe, expect, it } from "vitest";
import { PLAYER_X } from "./constants";
import { clearWorld, makeGame, STEP, sim } from "./testing";

describe("jumping", () => {
  it("jumps and lands", () => {
    const g = makeGame();
    g.jumpPress();
    expect(g.player.grounded).toBe(false);
    expect(g.events).toContain("jump");
    sim(g, 1);
    expect(g.player.grounded).toBe(true);
    expect(g.events).toContain("land");
  });

  it("cuts the jump short on release", () => {
    const g = makeGame();
    g.jumpPress();
    g.update(STEP);
    g.jumpRelease();
    expect(g.player.vy).toBeLessThanOrEqual(5);
  });

  it("allows one double jump", () => {
    const g = makeGame();
    g.jumpPress();
    sim(g, 0.2);
    g.jumpPress();
    expect(g.events).toContain("jump2");
    expect(g.player.jumpsLeft).toBe(0);
  });

  it("buffers a jump pressed just before landing", () => {
    const g = makeGame();
    g.jumpPress();
    g.update(STEP);
    g.jumpPress();
    let guard = 0;
    while (!(g.player.vy < 0 && g.player.y < 0.3) && guard++ < 2000)
      g.update(STEP);
    expect(guard).toBeLessThan(2000);
    g.events.length = 0;
    g.jumpPress();
    expect(g.events).not.toContain("jump");
    sim(g, 0.2);
    expect(g.events).toContain("land");
    expect(g.events).toContain("jump");
    expect(g.player.grounded).toBe(false);
  });

  it("dive clears a buffered jump", () => {
    const g = makeGame();
    g.jumpPress();
    g.update(STEP);
    g.jumpPress();
    let guard = 0;
    while (!(g.player.vy < 0 && g.player.y < 0.3) && guard++ < 2000)
      g.update(STEP);
    g.events.length = 0;
    g.jumpPress();
    g.dive();
    expect(g.events).toContain("dive");
    sim(g, 0.3);
    expect(g.events).toContain("land");
    expect(g.events).not.toContain("jump");
    expect(g.player.grounded).toBe(true);
  });

  it("grants a coyote jump after walking off a pit edge", () => {
    const g = makeGame();
    clearWorld(g);
    g.pits.push({ x: PLAYER_X - 0.5, w: 4 });
    g.update(STEP);
    expect(g.player.grounded).toBe(false);
    g.events.length = 0;
    g.jumpPress();
    expect(g.events).toContain("jump");
    expect(g.events).not.toContain("jump2");
  });
});

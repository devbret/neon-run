import type { AudioGraph } from "./graph";
import { env, noiseSource } from "./nodes";

export class SoundEffects {
  private graph: AudioGraph | null = null;

  attach(graph: AudioGraph): void {
    this.graph = graph;
  }

  jump(): void {
    this.blip(220, 660, 0.18, "square", 0.12);
  }

  jump2(): void {
    this.blip(330, 880, 0.15, "square", 0.1);
  }

  dive(): void {
    this.blip(500, 120, 0.2, "sawtooth", 0.1);
  }

  land(): void {
    this.blip(150, 60, 0.08, "triangle", 0.1);
  }

  fall(): void {
    this.blip(500, 55, 0.7, "sawtooth", 0.16);
  }

  orb(combo: number): void {
    const f = 700 * 1.09 ** Math.min(combo, 10);
    this.blip(f, f * 1.5, 0.09, "triangle", 0.14);
  }

  shieldGet(): void {
    this.blip(392, 784, 0.15, "sine", 0.15);
    this.blip(587, 1175, 0.15, "sine", 0.12, 0.06);
  }

  shieldBreak(): void {
    const g = this.graph;
    if (!g) return;
    const t = g.ctx.currentTime;
    const lp = g.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(2000, t);
    lp.frequency.exponentialRampToValueAtTime(200, t + 0.25);
    noiseSource(g, t, 0.25)
      .connect(lp)
      .connect(env(g.ctx, t, 0.005, 0.3, 0.25))
      .connect(g.sfx);
    this.blip(300, 80, 0.3, "sawtooth", 0.18);
  }

  nearMiss(): void {
    const g = this.graph;
    if (!g) return;
    const t = g.ctx.currentTime;
    const bp = g.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(500, t);
    bp.frequency.exponentialRampToValueAtTime(4000, t + 0.15);
    bp.Q.value = 2;
    noiseSource(g, t, 0.15)
      .connect(bp)
      .connect(env(g.ctx, t, 0.01, 0.18, 0.15))
      .connect(g.sfx);
  }

  milestone(): void {
    this.blip(523, 523, 0.09, "square", 0.12);
    this.blip(659, 659, 0.09, "square", 0.12, 0.07);
    this.blip(784, 784, 0.09, "square", 0.12, 0.14);
    this.blip(1046, 1046, 0.18, "square", 0.12, 0.21);
  }

  death(): void {
    const g = this.graph;
    if (!g) return;
    const t = g.ctx.currentTime;
    const dur = 0.45;
    const lp = g.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(3200, t);
    lp.frequency.exponentialRampToValueAtTime(120, t + dur);
    noiseSource(g, t, dur)
      .connect(lp)
      .connect(env(g.ctx, t, 0.005, 0.35, dur))
      .connect(g.sfx);
    this.blip(220, 35, 0.5, "sawtooth", 0.18);
  }

  private blip(
    f0: number,
    f1: number,
    dur: number,
    type: OscillatorType,
    vol: number,
    when = 0,
  ): void {
    const g = this.graph;
    if (!g) return;
    const t = g.ctx.currentTime + when;
    const osc = g.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
    osc.connect(env(g.ctx, t, 0.005, vol, dur)).connect(g.sfx);
    osc.start(t);
    osc.stop(t + dur);
  }
}

import type { AudioGraph } from "./graph";
import { env, noiseSource } from "./nodes";
import { freq } from "./pitch";
import { SPB, SPS } from "./timing";

export function kick(g: AudioGraph, t: number): void {
  const osc = g.ctx.createOscillator();
  osc.frequency.setValueAtTime(150, t);
  osc.frequency.exponentialRampToValueAtTime(42, t + 0.12);
  osc.connect(env(g.ctx, t, 0.005, 0.5, 0.25)).connect(g.music);
  osc.start(t);
  osc.stop(t + 0.3);
}

export function clap(g: AudioGraph, t: number): void {
  const bp = g.ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 1800;
  bp.Q.value = 1.2;
  noiseSource(g, t, 0.15)
    .connect(bp)
    .connect(env(g.ctx, t, 0.005, 0.22, 0.13))
    .connect(g.music);
}

export function hat(g: AudioGraph, t: number): void {
  const hp = g.ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 7500;
  noiseSource(g, t, 0.06)
    .connect(hp)
    .connect(env(g.ctx, t, 0.002, 0.1, 0.05))
    .connect(g.music);
}

export function bass(g: AudioGraph, f: number, t: number): void {
  const osc = g.ctx.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.value = f;
  const lp = g.ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 700;
  lp.Q.value = 2;
  osc
    .connect(lp)
    .connect(env(g.ctx, t, 0.01, 0.16, SPS * 1.8))
    .connect(g.music);
  osc.start(t);
  osc.stop(t + SPS * 2);
}

export function arp(g: AudioGraph, f: number, t: number): void {
  const osc = g.ctx.createOscillator();
  osc.type = "square";
  osc.frequency.value = f;
  const lp = g.ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 2500;
  const gain = env(g.ctx, t, 0.005, 0.06, SPS * 0.9);
  osc.connect(lp).connect(gain);
  gain.connect(g.music);
  gain.connect(g.delaySend);
  osc.start(t);
  osc.stop(t + SPS);
}

export function pad(g: AudioGraph, chord: number[], t: number): void {
  for (let i = 0; i < chord.length; i++) {
    const osc = g.ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.value = freq(chord[i] + 12);
    osc.detune.value = (i - 1) * 6;
    const lp = g.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 800;
    osc
      .connect(lp)
      .connect(env(g.ctx, t, 0.5, 0.035, SPB * 4))
      .connect(g.music);
    osc.start(t);
    osc.stop(t + SPB * 4 + 0.1);
  }
}

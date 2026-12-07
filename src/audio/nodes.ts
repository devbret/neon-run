import type { AudioGraph } from "./graph";

export function env(
  ctx: AudioContext,
  t: number,
  attack: number,
  peak: number,
  dur: number,
): GainNode {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak), t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  return g;
}

export function noiseSource(
  g: AudioGraph,
  t: number,
  dur: number,
): AudioBufferSourceNode {
  const src = g.ctx.createBufferSource();
  src.buffer = g.noise;
  src.loop = true;
  src.start(t);
  src.stop(t + dur);
  return src;
}

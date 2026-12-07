import { SPB } from "./timing";

export const MASTER_GAIN = 0.6;

export interface AudioGraph {
  ctx: AudioContext;
  master: GainNode;
  music: GainNode;
  sfx: GainNode;
  delaySend: GainNode;
  noise: AudioBuffer;
}

function createEcho(ctx: AudioContext, out: AudioNode): GainNode {
  const delay = ctx.createDelay(1);
  delay.delayTime.value = SPB * 0.75;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.3;
  delay.connect(feedback).connect(delay);
  const wet = ctx.createGain();
  wet.gain.value = 0.22;
  delay.connect(wet).connect(out);
  const send = ctx.createGain();
  send.connect(delay);
  return send;
}

function createNoise(ctx: AudioContext): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * 1);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

export function createGraph(muted: boolean): AudioGraph {
  const ctx = new AudioContext();

  const master = ctx.createGain();
  master.gain.value = muted ? 0 : MASTER_GAIN;
  const limiter = ctx.createDynamicsCompressor();
  master.connect(limiter).connect(ctx.destination);

  const music = ctx.createGain();
  music.gain.value = 0.8;
  music.connect(master);
  const sfx = ctx.createGain();
  sfx.gain.value = 0.9;
  sfx.connect(master);

  const delaySend = createEcho(ctx, music);
  const noise = createNoise(ctx);

  return { ctx, master, music, sfx, delaySend, noise };
}

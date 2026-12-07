import type { AudioGraph } from "./graph";
import { arp, bass, clap, hat, kick, pad } from "./instruments";
import { freq } from "./pitch";

export const LOOP_STEPS = 64;

const CHORDS = [
  [45, 48, 52],
  [41, 45, 48],
  [48, 52, 55],
  [43, 47, 50],
];
const ARP_SEQ = [0, 1, 2, 3, 2, 1];

export function playStep(g: AudioGraph, s: number, t: number): void {
  const chord = CHORDS[Math.floor(s / 16)];
  const inBar = s % 16;

  if (inBar % 4 === 0) kick(g, t);
  if (inBar === 4 || inBar === 12) clap(g, t);
  if (inBar % 4 === 2) hat(g, t);

  if (inBar % 2 === 0) {
    const octaveUp = inBar === 6 || inBar === 14 ? 12 : 0;
    bass(g, freq(chord[0] - 12 + octaveUp), t);
  }
  const idx = ARP_SEQ[s % ARP_SEQ.length];
  arp(g, freq(idx === 3 ? chord[0] + 24 : chord[idx] + 12), t);
  if (inBar === 0) pad(g, chord, t);
}

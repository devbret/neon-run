export const HUES = [0, 1.15, 2.3, 3.5, 4.6];

const BIOME_LEN = 300;
const TAU = Math.PI * 2;

export const biomeAt = (dist: number): number => Math.floor(dist / BIOME_LEN);

export function stepHue(hue: number, biome: number, dt: number): number {
  const target = HUES[biome % HUES.length];
  const dh = ((((target - hue + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
  return hue + dh * Math.min(1, dt * 1.5);
}

export type Color = readonly [number, number, number, number];

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

export function hueRotate(c: Color, a: number): Color {
  if (a === 0) return c;
  const cs = Math.cos(a);
  const sn = Math.sin(a);
  const k = 0.5773503;
  const [r, g, b] = c;
  const d = k * k * (r + g + b) * (1 - cs);
  return [
    clamp01(r * cs + k * (b - g) * sn + d),
    clamp01(g * cs + k * (r - b) * sn + d),
    clamp01(b * cs + k * (g - r) * sn + d),
    c[3],
  ];
}

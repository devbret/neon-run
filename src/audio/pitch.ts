export const freq = (midi: number): number => 440 * 2 ** ((midi - 69) / 12);

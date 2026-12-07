const SLOTS = 3;

export class Ripples {
  readonly data = new Float32Array(SLOTS * 4);

  private slot = 0;

  add(u: number, v: number, time: number, strength: number): void {
    const i = this.slot * 4;
    this.data[i] = u;
    this.data[i + 1] = v;
    this.data[i + 2] = time;
    this.data[i + 3] = strength;
    this.slot = (this.slot + 1) % SLOTS;
  }
}

import { type AudioGraph, createGraph, MASTER_GAIN } from "./graph";
import { Sequencer } from "./sequencer";
import { SoundEffects } from "./sfx";
import { SPB } from "./timing";

export class AudioEngine {
  muted = false;
  readonly sfx = new SoundEffects();

  private graph: AudioGraph | null = null;
  private sequencer: Sequencer | null = null;

  unlock(): void {
    if (this.graph) {
      this.resume();
      return;
    }
    this.graph = createGraph(this.muted);
    this.sfx.attach(this.graph);
    this.sequencer = new Sequencer(this.graph);
  }

  beat(fallbackTime: number): number {
    return this.sequencer?.beat() ?? fallbackTime / SPB;
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.graph) {
      this.graph.master.gain.setTargetAtTime(
        this.muted ? 0 : MASTER_GAIN,
        this.graph.ctx.currentTime,
        0.03,
      );
    }
    return this.muted;
  }

  suspend(): void {
    if (this.graph?.ctx.state === "running") void this.graph.ctx.suspend();
  }

  resume(): void {
    if (this.graph?.ctx.state === "suspended") void this.graph.ctx.resume();
  }
}

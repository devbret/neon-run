import type { AudioGraph } from "./graph";
import { LOOP_STEPS, playStep } from "./song";
import { SPB, SPS } from "./timing";

export class Sequencer {
  private readonly graph: AudioGraph;
  private readonly start: number;
  private nextStep = 0;
  private nextStepTime: number;

  constructor(graph: AudioGraph) {
    this.graph = graph;
    this.start = graph.ctx.currentTime + 0.1;
    this.nextStepTime = this.start;
    window.setInterval(() => this.schedule(), 30);
  }

  beat(): number | null {
    const { ctx } = this.graph;
    if (ctx.state !== "running") return null;
    return Math.max(0, (ctx.currentTime - this.start) / SPB);
  }

  private schedule(): void {
    const { ctx } = this.graph;
    if (ctx.state !== "running") return;
    const horizon = ctx.currentTime + 0.15;
    while (this.nextStepTime < horizon) {
      playStep(this.graph, this.nextStep % LOOP_STEPS, this.nextStepTime);
      this.nextStep++;
      this.nextStepTime += SPS;
    }
  }
}

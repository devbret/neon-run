import { BACKGROUND_FS } from "../shaders/background";
import { createPass, type Pass } from "./pass";
import { VIEW_H, VIEW_Y0 } from "./view";

export class Background {
  private gl: WebGL2RenderingContext;
  private pass: Pass;

  constructor(gl: WebGL2RenderingContext) {
    this.gl = gl;
    this.pass = createPass(gl, BACKGROUND_FS, [
      "u_time",
      "u_scroll",
      "u_aspect",
      "u_horizon",
      "u_beat",
      "u_hue",
    ]);
  }

  draw(
    time: number,
    scroll: number,
    aspect: number,
    beat: number,
    hue: number,
  ): void {
    const gl = this.gl;
    const u = this.pass.u;
    gl.useProgram(this.pass.prog);
    gl.uniform1f(u.u_time, time);
    gl.uniform1f(u.u_scroll, scroll);
    gl.uniform1f(u.u_aspect, aspect);
    gl.uniform1f(u.u_horizon, -VIEW_Y0 / VIEW_H);
    gl.uniform1f(u.u_beat, beat);
    gl.uniform1f(u.u_hue, hue);
    gl.bindVertexArray(null);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}

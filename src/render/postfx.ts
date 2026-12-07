import { createTarget, deleteTarget, type RenderTarget } from "../gfx/target";
import { BLUR_FS, BRIGHT_FS } from "../shaders/bloom";
import { COMPOSITE_FS } from "../shaders/composite";
import { createPass, type Pass } from "./pass";

const BLOOM_THRESHOLD = 0.4;

export class PostFx {
  private gl: WebGL2RenderingContext;
  private bright: Pass;
  private blur: Pass;
  private comp: Pass;
  private scene!: RenderTarget;
  private pingA!: RenderTarget;
  private pingB!: RenderTarget;
  private w = 0;
  private h = 0;

  constructor(gl: WebGL2RenderingContext) {
    this.gl = gl;
    this.bright = createPass(gl, BRIGHT_FS, ["u_tex", "u_threshold"]);
    this.blur = createPass(gl, BLUR_FS, ["u_tex", "u_dir"]);
    this.comp = createPass(gl, COMPOSITE_FS, [
      "u_scene",
      "u_bloom",
      "u_res",
      "u_time",
      "u_flash",
      "u_ripple[0]",
    ]);

    gl.useProgram(this.bright.prog);
    gl.uniform1i(this.bright.u.u_tex, 0);
    gl.useProgram(this.blur.prog);
    gl.uniform1i(this.blur.u.u_tex, 0);
    gl.useProgram(this.comp.prog);
    gl.uniform1i(this.comp.u.u_scene, 0);
    gl.uniform1i(this.comp.u.u_bloom, 1);
  }

  resize(w: number, h: number): void {
    const gl = this.gl;
    if (this.w > 0) {
      deleteTarget(gl, this.scene);
      deleteTarget(gl, this.pingA);
      deleteTarget(gl, this.pingB);
    }
    this.w = w;
    this.h = h;
    this.scene = createTarget(gl, w, h);
    const hw = Math.max(1, Math.floor(w / 2));
    const hh = Math.max(1, Math.floor(h / 2));
    this.pingA = createTarget(gl, hw, hh);
    this.pingB = createTarget(gl, hw, hh);
  }

  begin(): void {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.scene.fb);
    gl.viewport(0, 0, this.w, this.h);
  }

  end(time: number, flash: number, ripples: Float32Array): void {
    this.bloom();
    this.composite(time, flash, ripples);
  }

  private bloom(): void {
    const gl = this.gl;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.pingA.fb);
    gl.viewport(0, 0, this.pingA.w, this.pingA.h);
    gl.useProgram(this.bright.prog);
    gl.bindTexture(gl.TEXTURE_2D, this.scene.tex);
    gl.uniform1f(this.bright.u.u_threshold, BLOOM_THRESHOLD);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    this.blurPass(this.pingA, this.pingB, 1.2, 0);
    this.blurPass(this.pingB, this.pingA, 0, 1.2);
    this.blurPass(this.pingA, this.pingB, 2.4, 0);
    this.blurPass(this.pingB, this.pingA, 0, 2.4);
  }

  private blurPass(
    src: RenderTarget,
    dst: RenderTarget,
    dx: number,
    dy: number,
  ): void {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb);
    gl.viewport(0, 0, dst.w, dst.h);
    gl.useProgram(this.blur.prog);
    gl.bindTexture(gl.TEXTURE_2D, src.tex);
    gl.uniform2f(this.blur.u.u_dir, dx / src.w, dy / src.h);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  private composite(time: number, flash: number, ripples: Float32Array): void {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.w, this.h);
    gl.useProgram(this.comp.prog);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.scene.tex);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.pingA.tex);
    gl.uniform2f(this.comp.u.u_res, this.w, this.h);
    gl.uniform1f(this.comp.u.u_time, time);
    gl.uniform1f(this.comp.u.u_flash, Math.min(1, flash));
    gl.uniform4fv(this.comp.u["u_ripple[0]"], ripples);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.activeTexture(gl.TEXTURE0);
  }
}

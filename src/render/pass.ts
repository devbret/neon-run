import { createProgram } from "../gfx/program";
import { FULLSCREEN_VS } from "../shaders/fullscreen";

export interface Pass {
  prog: WebGLProgram;
  u: Record<string, WebGLUniformLocation | null>;
}

export function createPass(
  gl: WebGL2RenderingContext,
  fs: string,
  uniforms: string[],
): Pass {
  const prog = createProgram(gl, FULLSCREEN_VS, fs);
  const u: Record<string, WebGLUniformLocation | null> = {};
  for (const name of uniforms) u[name] = gl.getUniformLocation(prog, name);
  return { prog, u };
}

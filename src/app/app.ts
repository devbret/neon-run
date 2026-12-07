import { AudioEngine } from "../audio/engine";
import { Game } from "../game/game";
import { Particles } from "../particles/particles";
import { Renderer } from "../render/renderer";
import { Hud } from "./hud";

export interface App {
  canvas: HTMLCanvasElement;
  gl: WebGL2RenderingContext;
  game: Game;
  renderer: Renderer;
  particles: Particles;
  audio: AudioEngine;
  hud: Hud;
  glLost: boolean;
}

export function createApp(): App {
  const canvas = document.getElementById("glcanvas") as HTMLCanvasElement;
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
  if (!gl) throw new Error("WebGL2 is not supported by this browser");

  return {
    canvas,
    gl,
    game: new Game(),
    renderer: new Renderer(gl),
    particles: new Particles(),
    audio: new AudioEngine(),
    hud: new Hud(),
    glLost: false,
  };
}

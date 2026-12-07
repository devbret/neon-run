import { Renderer } from "../render/renderer";
import type { App } from "./app";
import { setPaused } from "./pause";

export function bindResize(app: App): void {
  const { canvas } = app;
  const resize = (): void => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
    canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
    app.renderer.resize(canvas.width, canvas.height);
  };
  window.addEventListener("resize", resize);
  resize();
}

export function bindContextLoss(app: App): void {
  const { canvas, gl } = app;

  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    app.glLost = true;
    setPaused(app, true);
  });

  canvas.addEventListener("webglcontextrestored", () => {
    app.renderer = new Renderer(gl);
    app.renderer.resize(canvas.width, canvas.height);
    app.glLost = false;
  });
}

import { createApp } from "./app/app";
import { bindContextLoss, bindResize } from "./app/display";
import { bindKeyboard } from "./app/keyboard";
import { startLoop } from "./app/loop";
import { bindVisibility } from "./app/pause";
import { bindPointer } from "./app/pointer";

const app = createApp();

if (import.meta.env.DEV) {
  (window as unknown as Record<string, unknown>).game = app.game;
}

bindResize(app);
bindKeyboard(app);
bindPointer(app);
bindVisibility(app);
bindContextLoss(app);
startLoop(app);

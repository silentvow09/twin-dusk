// Pointer and keyboard input, mapped from screen pixels into the 1280x720
// stage. Clicks land on HUD buttons, menu cards, overlay actions, or one of
// the two panels; the keyboard drives a crosshair over the changed picture.
import { PANEL, STAGE } from './config.js';
import { BUTTONS } from './render.js';

export function stagePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / STAGE.width, rect.height / STAGE.height);
  const offsetX = (rect.width - STAGE.width * scale) / 2;
  const offsetY = (rect.height - STAGE.height * scale) / 2;
  return {
    x: (event.clientX - rect.left - offsetX) / scale,
    y: (event.clientY - rect.top - offsetY) / scale,
  };
}
export function panelAt(point) {
  if (point.y < PANEL.top || point.y > PANEL.top + PANEL.height) return null;
  if (point.x >= PANEL.leftX && point.x <= PANEL.leftX + PANEL.width) {
    return { panel: 'left', x: point.x - PANEL.leftX, y: point.y - PANEL.top };
  }
  if (point.x >= PANEL.rightX && point.x <= PANEL.rightX + PANEL.width) {
    return { panel: 'right', x: point.x - PANEL.rightX, y: point.y - PANEL.top };
  }
  return null;
}
export function buttonAt(point) {
  for (const [id, box] of Object.entries(BUTTONS)) {
    if (point.x >= box.x && point.x <= box.x + box.w && point.y >= box.y && point.y <= box.y + box.h) return id;
  }
  return null;
}
export function boxAt(boxes, point) {
  return boxes.find((box) => point.x >= box.x && point.x <= box.x + box.w && point.y >= box.y && point.y <= box.y + box.h) || null;
}

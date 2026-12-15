// Twin Dusk entry point: canvas sizing, the animation loop, and wiring
// pointer/keyboard input to the game rules, sound and screen-reader status.
import { PANEL, STAGE } from './config.js';
import { isMuted, playClick, playFanfare, playFind, playHint, playTick, playWrong, setMuted } from './audio.js';
import { boxAt, buttonAt, panelAt, stagePoint } from './input.js';
import { render } from './render.js';
import { applyShot } from './shots.js';
import { SCREEN, createGame, levelOf, remaining, startLevel, tapPanel, tick, useHint } from './state.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const game = createGame();
let view = { cards: [], actions: [] };

const params = new URLSearchParams(location.search);
if (params.has('shot')) applyShot(game, params.get('shot'));

function announce() {
  if (game.screen === SCREEN.PLAY) {
    status.textContent = `${levelOf(game).name}: found ${game.found.size} of ${levelOf(game).diffs.length}, ${remaining(game)} remaining, ${Math.ceil(game.timeLeft)} seconds left, score ${game.score}.`;
  } else if (game.screen === SCREEN.MENU) {
    status.textContent = 'Twin Dusk menu. Choose a level.';
  }
}
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
}
window.addEventListener('resize', resize);
resize();

function handleTap(point) {
  if (game.screen === SCREEN.MENU) {
    const card = boxAt(view.cards, point);
    if (card && !card.locked) {
      playClick();
      startLevel(game, card.index);
      announce();
    }
    return;
  }
  const action = boxAt(view.actions.map((entry) => ({ ...entry.box, id: entry.id })), point);
  if (action) {
    playClick();
    if (action.id === 'resume') game.paused = false;
    if (action.id === 'restart' || action.id === 'retry') startLevel(game, game.levelIndex);
    if (action.id === 'replay') startLevel(game, game.levelIndex);
    if (action.id === 'next') startLevel(game, game.levelIndex + 1, true);
    if (action.id === 'again') startLevel(game, 0);
    if (action.id === 'menu') { game.screen = SCREEN.MENU; game.paused = false; }
    announce();
    return;
  }
  const button = buttonAt(point);
  if (button === 'hint') { if (useHint(game)) playHint(); announce(); return; }
  if (button === 'pause') { game.paused = !game.paused; playClick(); return; }
  if (button === 'menu') { game.screen = SCREEN.MENU; game.paused = false; playClick(); announce(); return; }
  const panel = panelAt(point);
  if (panel) markAt(panel.x, panel.y, panel.panel);
}
function markAt(x, y, panel) {
  const before = game.screen;
  const result = tapPanel(game, x, y);
  if (!result) return;
  if (result.kind === 'find') {
    playFind(result.combo);
    if (game.screen !== before) playFanfare();
  } else if (result.kind === 'miss') {
    game.lastMiss.panel = panel;
    playWrong();
  }
  announce();
}
canvas.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  handleTap(stagePoint(canvas, event));
});
window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'm') { setMuted(!isMuted()); return; }
  if (game.screen === SCREEN.MENU) {
    const index = Number(key) - 1;
    if (index >= 0 && index < game.unlocked) { startLevel(game, index); announce(); }
    return;
  }
  if (key === 'h') { if (useHint(game)) playHint(); return; }
  if (key === 'p' || key === 'escape') { game.paused = !game.paused; return; }
  if (key === 'r') { startLevel(game, game.levelIndex); announce(); return; }
  const step = event.shiftKey ? 6 : 22;
  const moves = { arrowleft: [-step, 0], a: [-step, 0], arrowright: [step, 0], d: [step, 0], arrowup: [0, -step], w: [0, -step], arrowdown: [0, step], s: [0, step] };
  if (moves[key]) {
    event.preventDefault();
    game.crosshair.visible = true;
    game.crosshair.x = Math.max(8, Math.min(PANEL.width - 8, game.crosshair.x + moves[key][0]));
    game.crosshair.y = Math.max(8, Math.min(PANEL.height - 8, game.crosshair.y + moves[key][1]));
  }
  if ((key === 'enter' || key === ' ') && game.crosshair.visible) {
    event.preventDefault();
    markAt(game.crosshair.x, game.crosshair.y, 'right');
  }
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  tick(game, dt);
  if (game.tickedSecond) { playTick(); game.tickedSecond = false; }
  const scale = Math.min(canvas.width / STAGE.width, canvas.height / STAGE.height);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#14101f';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, (canvas.width - STAGE.width * scale) / 2, (canvas.height - STAGE.height * scale) / 2);
  view = render(ctx, game);
  requestAnimationFrame(frame);
}
announce();
requestAnimationFrame(frame);

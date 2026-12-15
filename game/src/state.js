// Game state and rules: screens, the hunt itself (find, miss, hint), combo
// scoring, the countdown, and level-to-level progression with star ratings.
import { RULES } from './config.js';
import { LEVELS } from './scenes.js';

export const SCREEN = { MENU: 'menu', PLAY: 'play', COMPLETE: 'complete', TIMEUP: 'timeup', VICTORY: 'victory' };

export function createGame() {
  return {
    screen: SCREEN.MENU,
    levelIndex: 0,
    unlocked: 1,
    found: new Set(),
    foundAt: new Map(),
    timeLeft: 0,
    score: 0,
    levelScore: 0,
    combo: 0,
    comboTimer: 0,
    bestCombo: 0,
    hintsLeft: RULES.hintsPerLevel,
    hintId: null,
    hintTimer: 0,
    mistakes: 0,
    paused: false,
    elapsed: 0,
    lastFind: null,
    lastMiss: null,
    message: '',
    messageTimer: 0,
    stars: {},
    totalFound: 0,
    crosshair: { x: 300, y: 260, visible: false },
    hover: null,
  };
}
export function levelOf(game) { return LEVELS[game.levelIndex]; }
export function remaining(game) { return levelOf(game).diffs.length - game.found.size; }

export function startLevel(game, index, keepScore = false) {
  game.levelIndex = Math.max(0, Math.min(index, LEVELS.length - 1));
  game.screen = SCREEN.PLAY;
  game.found = new Set();
  game.foundAt = new Map();
  game.timeLeft = levelOf(game).seconds;
  game.levelScore = 0;
  if (!keepScore) game.score = 0;
  game.combo = 0;
  game.comboTimer = 0;
  game.hintsLeft = RULES.hintsPerLevel;
  game.hintId = null;
  game.hintTimer = 0;
  game.mistakes = 0;
  game.paused = false;
  game.lastFind = null;
  game.lastMiss = null;
  game.message = `Find ${levelOf(game).diffs.length} differences`;
  game.messageTimer = 2.4;
}

export function tapPanel(game, x, y) {
  if (game.screen !== SCREEN.PLAY || game.paused) return null;
  const level = levelOf(game);
  let nearest = null;
  let nearestDistance = Infinity;
  for (const diff of level.diffs) {
    if (game.found.has(diff.id)) continue;
    const distance = Math.hypot(x - diff.x, y - diff.y);
    if (distance < nearestDistance) { nearestDistance = distance; nearest = diff; }
  }
  if (nearest && nearestDistance <= nearest.r) {
    game.found.add(nearest.id);
    game.foundAt.set(nearest.id, game.elapsed);
    game.combo = game.comboTimer > 0 ? game.combo + 1 : 1;
    game.comboTimer = RULES.comboWindowSeconds;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    const points = RULES.findPoints + (game.combo - 1) * RULES.comboStep;
    game.score += points;
    game.levelScore += points;
    game.totalFound += 1;
    game.lastFind = { diff: nearest, points, at: game.elapsed };
    if (game.hintId === nearest.id) { game.hintId = null; game.hintTimer = 0; }
    game.message = remaining(game) === 0 ? 'All found!' : `${remaining(game)} to go`;
    game.messageTimer = 1.6;
    if (remaining(game) === 0) finishLevel(game);
    return { kind: 'find', diff: nearest, points, combo: game.combo };
  }
  // Tapping an already-marked difference is not a mistake.
  for (const diff of level.diffs) {
    if (game.found.has(diff.id) && Math.hypot(x - diff.x, y - diff.y) <= diff.r) {
      return { kind: 'already', diff };
    }
  }
  game.mistakes += 1;
  game.combo = 0;
  game.comboTimer = 0;
  game.timeLeft = Math.max(0, game.timeLeft - RULES.wrongPenaltySeconds);
  game.lastMiss = { x, y, at: game.elapsed };
  game.message = `Not there — minus ${RULES.wrongPenaltySeconds} seconds`;
  game.messageTimer = 1.6;
  if (game.timeLeft <= 0) game.screen = SCREEN.TIMEUP;
  return { kind: 'miss', x, y };
}

export function useHint(game) {
  if (game.screen !== SCREEN.PLAY || game.paused || game.hintsLeft <= 0) return null;
  const open = levelOf(game).diffs.filter((diff) => !game.found.has(diff.id));
  if (open.length === 0) return null;
  const pick = open[Math.floor(Math.random() * open.length)];
  game.hintsLeft -= 1;
  game.hintId = pick.id;
  game.hintTimer = 3.2;
  game.score = Math.max(0, game.score - RULES.hintCostPoints);
  game.levelScore = Math.max(0, game.levelScore - RULES.hintCostPoints);
  game.message = 'Hint: watch the pulsing ring';
  game.messageTimer = 1.8;
  return pick;
}

function finishLevel(game) {
  const bonus = Math.ceil(game.timeLeft) * RULES.timeBonusPerSecond;
  game.score += bonus;
  game.levelScore += bonus;
  game.lastBonus = bonus;
  const clean = game.mistakes === 0 && game.hintsLeft === RULES.hintsPerLevel;
  const stars = clean ? 3 : game.mistakes <= 3 ? 2 : 1;
  game.stars[levelOf(game).id] = Math.max(game.stars[levelOf(game).id] || 0, stars);
  game.unlocked = Math.max(game.unlocked, Math.min(LEVELS.length, game.levelIndex + 2));
  game.screen = game.levelIndex === LEVELS.length - 1 ? SCREEN.VICTORY : SCREEN.COMPLETE;
}

export function tick(game, dt) {
  game.elapsed += dt;
  if (game.messageTimer > 0) game.messageTimer -= dt;
  if (game.hintTimer > 0) {
    game.hintTimer -= dt;
    if (game.hintTimer <= 0) game.hintId = null;
  }
  if (game.screen !== SCREEN.PLAY || game.paused) return;
  if (game.comboTimer > 0) {
    game.comboTimer -= dt;
    if (game.comboTimer <= 0) game.combo = 0;
  }
  const before = Math.ceil(game.timeLeft);
  game.timeLeft = Math.max(0, game.timeLeft - dt);
  game.tickedSecond = Math.ceil(game.timeLeft) !== before && game.timeLeft <= 10 && game.timeLeft > 0;
  if (game.timeLeft <= 0 && remaining(game) > 0) game.screen = SCREEN.TIMEUP;
}

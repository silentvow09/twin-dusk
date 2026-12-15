// Screenshot scenes behind ?shot=harbor|market|festival|menu. Each one puts
// the real game into a genuine mid-hunt state — some differences already
// ringed, several still hiding, the counter and timer live — so the frame is
// exactly what playing looks like.
import { LEVELS } from './scenes.js';
import { SCREEN, startLevel, tapPanel } from './state.js';

function hunt(game, levelIndex, findIds, secondsUsed) {
  startLevel(game, levelIndex);
  game.unlocked = 5;
  for (const id of findIds) {
    const diff = LEVELS[levelIndex].diffs.find((entry) => entry.id === id);
    if (diff) tapPanel(game, diff.x, diff.y);
    game.elapsed += 2.1;
  }
  game.timeLeft -= secondsUsed;
  game.message = '';
  game.messageTimer = 0;
  game.lastFind = null;
  return game;
}
export function applyShot(game, name) {
  if (name === 'harbor') {
    hunt(game, 0, ['sail', 'lamp', 'barrel'], 34);
    game.combo = 3;
    game.message = '4 still hiding';
    game.messageTimer = 9;
  } else if (name === 'market') {
    hunt(game, 1, ['apples', 'sign', 'hat', 'bunting'], 47);
    game.combo = 2;
    game.message = '4 still hiding';
    game.messageTimer = 9;
  } else if (name === 'festival') {
    hunt(game, 3, ['moon', 'firework', 'banner', 'lantern', 'cabin'], 52);
    game.hintId = 'balloon';
    game.hintTimer = 9;
    game.hintsLeft = 2;
    game.combo = 4;
    game.message = 'Hint: watch the pulsing ring';
    game.messageTimer = 9;
  } else if (name === 'garden') {
    hunt(game, 2, ['kite', 'jug', 'collar'], 40);
  } else if (name === 'station') {
    hunt(game, 4, ['signal', 'sign', 'snow'], 40);
  } else if (name === 'menu') {
    game.screen = SCREEN.MENU;
    game.unlocked = 5;
    game.stars = { harbor: 3, market: 2, garden: 3, festival: 1 };
  }
  return game;
}

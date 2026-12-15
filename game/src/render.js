// Rendering: the HUD (counter, timer bar, score, combo, hints), the two
// picture panels with found-markers and hint pulses, and every overlay —
// menu with level cards, pause, level complete, time up and victory.
import { COLORS, PANEL, RULES, STAGE } from './config.js';
import { circle, fillRound, line, roundRect, star, text } from './drawkit.js';
import { LEVELS } from './scenes.js';
import { SCREEN, levelOf, remaining } from './state.js';

export const BUTTONS = {
  hint: { x: 1052, y: 22, w: 96, h: 40, label: 'Hint' },
  pause: { x: 1160, y: 22, w: 96, h: 40, label: 'Pause' },
  menu: { x: 24, y: 22, w: 96, h: 40, label: 'Levels' },
};
function button(ctx, box, label, active = true) {
  fillRound(ctx, box.x, box.y, box.w, box.h, 12, active ? COLORS.hudSoft : '#241a3d');
  roundRect(ctx, box.x, box.y, box.w, box.h, 12);
  ctx.strokeStyle = active ? COLORS.accent : '#4a3a6e';
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, label, box.x + box.w / 2, box.y + box.h / 2 + 1, 19, active ? COLORS.paper : '#8a7aa8');
}
function formatTime(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

function drawPanel(ctx, game, originX, variant) {
  const level = levelOf(game);
  ctx.save();
  roundRect(ctx, originX, PANEL.top, PANEL.width, PANEL.height, 16);
  ctx.clip();
  ctx.translate(originX, PANEL.top);
  level.paint(ctx, variant === 'right' ? new Set(level.diffs.map((d) => d.id)) : new Set());
  // Found markers ring the difference in both pictures.
  for (const diff of level.diffs) {
    if (!game.found.has(diff.id)) continue;
    const age = game.elapsed - (game.foundAt.get(diff.id) || 0);
    const pop = age < 0.35 ? 1 + (0.35 - age) * 1.4 : 1;
    const r = RULES.markerRadius * pop;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath(); ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = COLORS.good; ctx.lineWidth = 4; ctx.stroke();
    circle(ctx, diff.x + r * 0.72, diff.y - r * 0.72, 11, COLORS.good);
    line(ctx, diff.x + r * 0.72 - 5, diff.y - r * 0.72, diff.x + r * 0.72 - 1, diff.y - r * 0.72 + 5, '#fff', 3);
    line(ctx, diff.x + r * 0.72 - 1, diff.y - r * 0.72 + 5, diff.x + r * 0.72 + 6, diff.y - r * 0.72 - 5, '#fff', 3);
  }
  if (game.hintId && game.hintTimer > 0) {
    const diff = level.diffs.find((d) => d.id === game.hintId);
    if (diff) {
      const pulse = 34 + Math.sin(game.elapsed * 7) * 9;
      ctx.beginPath(); ctx.arc(diff.x, diff.y, pulse, 0, Math.PI * 2);
      ctx.strokeStyle = COLORS.accent; ctx.lineWidth = 5; ctx.setLineDash([10, 8]); ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  if (game.lastMiss && game.elapsed - game.lastMiss.at < 0.7 && variant === game.lastMiss.panel) {
    const { x, y } = game.lastMiss;
    line(ctx, x - 14, y - 14, x + 14, y + 14, COLORS.bad, 6);
    line(ctx, x + 14, y - 14, x - 14, y + 14, COLORS.bad, 6);
  }
  ctx.restore();
  roundRect(ctx, originX, PANEL.top, PANEL.width, PANEL.height, 16);
  ctx.strokeStyle = 'rgba(255,247,232,0.85)';
  ctx.lineWidth = 3;
  ctx.stroke();
  fillRound(ctx, originX + 14, PANEL.top + 12, 118, 30, 15, 'rgba(20,14,38,0.72)');
  text(ctx, variant === 'left' ? 'ORIGINAL' : 'CHANGED', originX + 73, PANEL.top + 28, 15, COLORS.paper);
}

function drawHud(ctx, game) {
  const level = levelOf(game);
  ctx.fillStyle = COLORS.hud;
  ctx.fillRect(0, 0, STAGE.width, 104);
  button(ctx, BUTTONS.menu, '☰ Levels');
  text(ctx, `Level ${game.levelIndex + 1} · ${level.name}`, 140, 34, 25, COLORS.paper, 'left');
  text(ctx, level.sub, 140, 64, 16, '#c9b8e8', 'left', 'normal');
  // Found counter with pips
  const total = level.diffs.length;
  text(ctx, `Found ${game.found.size} / ${total}`, 606, 30, 26, COLORS.accent);
  text(ctx, remaining(game) === 0 ? 'all differences found' : `${remaining(game)} still hiding`, 606, 56, 16, '#c9b8e8', 'center', 'normal');
  for (let i = 0; i < total; i += 1) {
    circle(ctx, 606 + (i - (total - 1) / 2) * 22, 82, 7, i < game.found.size ? COLORS.good : '#4a3a6e');
  }
  // Timer
  const fraction = Math.max(0, game.timeLeft / level.seconds);
  const urgent = game.timeLeft <= 15 && game.screen === SCREEN.PLAY;
  text(ctx, `⏱ ${formatTime(game.timeLeft)}`, 900, 32, 27, urgent ? '#ff7a7a' : COLORS.paper);
  fillRound(ctx, 812, 54, 176, 13, 7, '#3a2a5e');
  fillRound(ctx, 812, 54, 176 * fraction, 13, 7, urgent ? COLORS.bad : COLORS.accent);
  text(ctx, `Score ${game.score}`, 900, 86, 18, COLORS.paper);
  if (game.combo >= 2) {
    fillRound(ctx, 706, 18, 104, 34, 17, COLORS.accentDeep);
    text(ctx, `COMBO ×${game.combo}`, 758, 36, 17, '#fff7e8');
  }
  button(ctx, BUTTONS.hint, `💡 Hint ${game.hintsLeft}`, game.hintsLeft > 0);
  button(ctx, BUTTONS.pause, game.paused ? '▶ Resume' : '⏸ Pause');
  if (game.messageTimer > 0 && game.message) {
    ctx.globalAlpha = Math.min(1, game.messageTimer);
    fillRound(ctx, 440, 656, 400, 40, 20, 'rgba(20,14,38,0.85)');
    text(ctx, game.message, 640, 677, 19, COLORS.paper);
    ctx.globalAlpha = 1;
  }
  if (game.lastFind && game.elapsed - game.lastFind.at < 1.1) {
    const diff = game.lastFind.diff;
    const rise = (game.elapsed - game.lastFind.at) * 44;
    ctx.globalAlpha = 1 - (game.elapsed - game.lastFind.at) / 1.1;
    text(ctx, `+${game.lastFind.points}`, PANEL.rightX + diff.x, PANEL.top + diff.y - 46 - rise, 26, COLORS.accent);
    ctx.globalAlpha = 1;
  }
}

function overlay(ctx, title, lines, actions) {
  ctx.fillStyle = 'rgba(16,10,32,0.72)';
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  fillRound(ctx, 340, 150, 600, 420, 26, COLORS.paper);
  fillRound(ctx, 340, 150, 600, 92, 26, COLORS.hudSoft);
  ctx.fillStyle = COLORS.hudSoft;
  ctx.fillRect(340, 216, 600, 26);
  text(ctx, title, 640, 198, 40, COLORS.paper);
  lines.forEach((lineText, i) => text(ctx, lineText, 640, 292 + i * 36, 21, COLORS.ink, 'center', i === 0 ? 'bold' : 'normal'));
  actions.forEach((action, i) => {
    const box = { x: 640 - 150, y: 428 + i * 62, w: 300, h: 50 };
    action.box = box;
    fillRound(ctx, box.x, box.y, box.w, box.h, 16, i === 0 ? COLORS.accentDeep : COLORS.hudSoft);
    text(ctx, action.label, 640, box.y + 26, 21, '#fff7e8');
  });
  return actions;
}

export function drawMenu(ctx, game) {
  const gradient = ctx.createLinearGradient(0, 0, 0, STAGE.height);
  gradient.addColorStop(0, '#2c1e55');
  gradient.addColorStop(0.6, '#6e3560');
  gradient.addColorStop(1, '#e2672a');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  circle(ctx, 640, 560, 130, 'rgba(255,205,130,0.30)');
  circle(ctx, 640, 560, 92, 'rgba(255,217,138,0.85)');
  text(ctx, 'TWIN DUSK', 640, 92, 76, COLORS.paper);
  text(ctx, 'Spot the difference — two pictures, a handful of quiet changes', 640, 148, 23, '#ffe9c9', 'center', 'normal');
  text(ctx, 'Click a difference in either picture. Wrong taps cost 5 seconds. Hints pulse a ring.', 640, 182, 18, '#e8d8ff', 'center', 'normal');
  const cards = [];
  LEVELS.forEach((level, i) => {
    const x = 64 + i * 238;
    const y = 238;
    const locked = i >= game.unlocked;
    fillRound(ctx, x, y, 214, 252, 20, locked ? 'rgba(36,26,61,0.88)' : COLORS.paper);
    ctx.save();
    roundRect(ctx, x + 12, y + 12, 190, 128, 12);
    ctx.clip();
    ctx.translate(x + 12, y + 12);
    ctx.scale(190 / PANEL.width, 128 / PANEL.height);
    level.paint(ctx, new Set());
    ctx.restore();
    text(ctx, `Level ${i + 1}`, x + 107, y + 162, 16, locked ? '#8a7aa8' : COLORS.accentDeep);
    text(ctx, level.name, x + 107, y + 188, 21, locked ? '#c9b8e8' : COLORS.ink);
    text(ctx, locked ? '🔒 finish the level before' : `${level.diffs.length} differences · ${Math.floor(level.seconds / 60)}:${String(level.seconds % 60).padStart(2, '0')}`, x + 107, y + 216, 15, locked ? '#8a7aa8' : '#6e5a8a', 'center', 'normal');
    const stars = game.stars[level.id] || 0;
    for (let s = 0; s < 3; s += 1) star(ctx, x + 79 + s * 28, y + 238, 10, s < stars ? '#ffb84d' : '#d8cbb8');
    cards.push({ x, y, w: 214, h: 252, index: i, locked });
  });
  text(ctx, 'Mouse / touch to mark · Arrow keys + Enter for the crosshair · H hint · P pause · M mute', 640, 552, 18, '#ffe9c9', 'center', 'normal');
  text(ctx, 'Five scenes, rising difficulty: more differences, sneakier changes, less time.', 640, 584, 18, '#e8d8ff', 'center', 'normal');
  return cards;
}

export function render(ctx, game) {
  ctx.fillStyle = '#14101f';
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  if (game.screen === SCREEN.MENU) return { cards: drawMenu(ctx, game), actions: [] };
  drawPanel(ctx, game, PANEL.leftX, 'left');
  drawPanel(ctx, game, PANEL.rightX, 'right');
  drawHud(ctx, game);
  if (game.crosshair.visible && game.screen === SCREEN.PLAY) {
    const cx = PANEL.rightX + game.crosshair.x;
    const cy = PANEL.top + game.crosshair.y;
    ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.strokeStyle = COLORS.accent; ctx.lineWidth = 3; ctx.stroke();
    line(ctx, cx - 34, cy, cx - 12, cy, COLORS.accent, 3);
    line(ctx, cx + 12, cy, cx + 34, cy, COLORS.accent, 3);
    line(ctx, cx, cy - 34, cx, cy - 12, COLORS.accent, 3);
    line(ctx, cx, cy + 12, cx, cy + 34, COLORS.accent, 3);
  }
  let actions = [];
  if (game.paused && game.screen === SCREEN.PLAY) {
    actions = overlay(ctx, 'Paused', ['Take a breath. The pictures wait.'], [
      { id: 'resume', label: '▶ Resume' },
      { id: 'restart', label: '↻ Restart level' },
      { id: 'menu', label: '☰ All levels' },
    ]);
  } else if (game.screen === SCREEN.COMPLETE) {
    const stars = game.stars[levelOf(game).id] || 1;
    actions = overlay(ctx, 'Level complete! 🎉', [
      `${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}  ·  Level score ${game.levelScore}`,
      `Time bonus +${game.lastBonus || 0} · Mistakes ${game.mistakes} · Best combo ×${Math.max(1, game.bestCombo)}`,
      `Next: ${LEVELS[game.levelIndex + 1].name} — ${LEVELS[game.levelIndex + 1].diffs.length} differences`,
    ], [
      { id: 'next', label: '▶ Next level' },
      { id: 'replay', label: '↻ Replay for 3 stars' },
      { id: 'menu', label: '☰ All levels' },
    ]);
  } else if (game.screen === SCREEN.TIMEUP) {
    actions = overlay(ctx, "Time's up ⏰", [
      `You found ${game.found.size} of ${levelOf(game).diffs.length} — ${remaining(game)} still hiding`,
      'The missed differences now glow on both pictures.',
    ], [
      { id: 'retry', label: '↻ Try again' },
      { id: 'menu', label: '☰ All levels' },
    ]);
    // Reveal the missed ones behind the panel edges.
    for (const diff of levelOf(game).diffs) {
      if (game.found.has(diff.id)) continue;
      for (const originX of [PANEL.leftX, PANEL.rightX]) {
        ctx.beginPath(); ctx.arc(originX + diff.x, PANEL.top + diff.y, 30, 0, Math.PI * 2);
        ctx.strokeStyle = COLORS.bad; ctx.lineWidth = 4; ctx.setLineDash([8, 7]); ctx.stroke(); ctx.setLineDash([]);
      }
    }
  } else if (game.screen === SCREEN.VICTORY) {
    const totalStars = Object.values(game.stars).reduce((sum, value) => sum + value, 0);
    actions = overlay(ctx, 'You spotted them all! 🏆', [
      `Final score ${game.score} · Stars ${totalStars} / ${LEVELS.length * 3}`,
      `Best combo ×${Math.max(1, game.bestCombo)} · ${game.totalFound} differences found`,
      'Every scene is open now — replay any level for a perfect run.',
    ], [
      { id: 'menu', label: '☰ All levels' },
      { id: 'again', label: '↻ Play from level 1' },
    ]);
  }
  return { cards: [], actions };
}

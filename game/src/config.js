// Twin Dusk layout and tuning: one 1280x720 stage, two 600x520 picture
// panels under a HUD band, five scenes that ask for more finds in less time.
export const STAGE = { width: 1280, height: 720 };
export const PANEL = { width: 600, height: 520, top: 116, leftX: 24, rightX: 656 };
export const HUD = { height: 100 };
export const RULES = {
  hintsPerLevel: 3,
  wrongPenaltySeconds: 5,
  findPoints: 100,
  comboStep: 25,
  comboWindowSeconds: 8,
  hintCostPoints: 150,
  timeBonusPerSecond: 5,
  markerRadius: 30,
};
export const COLORS = {
  ink: '#241a33',
  paper: '#fff7e8',
  accent: '#ffb84d',
  accentDeep: '#e2672a',
  teal: '#1f7a72',
  good: '#3fae5a',
  bad: '#d64545',
  hud: '#1d1530',
  hudSoft: '#2b1f47',
};
export const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';

// The five picture pairs. Each painter draws one rich scene; the right-hand
// panel passes the set of active difference ids, and the painter quietly
// changes exactly those details — a colour swapped, an object gone, a light
// out. Difference hit-zones sit on the changed detail in panel coordinates.
import { bird, circle, cloud, ellipse, fillRound, line, person, poly, seededRandom, skyGradient, softShadow, star, text, tree } from './drawkit.js';

function paintHarbor(ctx, d) {
  skyGradient(ctx, 600, 520, [[0, '#3b2a63'], [0.45, '#b84a6e'], [0.72, '#f28c5a'], [1, '#f7b267']]);
  circle(ctx, 452, d.has('sun') ? 196 : 168, 44, '#ffd98a');
  circle(ctx, 452, d.has('sun') ? 196 : 168, 56, 'rgba(255,190,110,0.25)');
  cloud(ctx, 120, 84, 1, 'rgba(255,205,180,0.75)');
  cloud(ctx, 320, 56, 0.75, 'rgba(255,190,190,0.6)');
  cloud(ctx, 520, 110, 0.65, 'rgba(255,205,180,0.55)');
  bird(ctx, 96, 140, 1, '#2c1e44');
  bird(ctx, 150, 118, 0.8, '#2c1e44');
  if (!d.has('gull')) bird(ctx, 210, 152, 0.9, '#2c1e44');
  bird(ctx, 268, 104, 0.7, '#2c1e44');
  poly(ctx, [[0, 300], [90, 238], [190, 300]], '#5a3a6e');
  poly(ctx, [[120, 300], [240, 252], [350, 300]], '#6b4478');
  // Sea
  const sea = ctx.createLinearGradient(0, 298, 0, 452);
  sea.addColorStop(0, '#8a5578'); sea.addColorStop(0.5, '#4a3a72'); sea.addColorStop(1, '#2e2a55');
  ctx.fillStyle = sea; ctx.fillRect(0, 298, 600, 154);
  ctx.fillStyle = 'rgba(255,205,130,0.5)';
  const rng = seededRandom(7);
  for (let i = 0; i < 26; i += 1) {
    const y = 308 + i * 6.4;
    const w = 14 + rng() * 42 * (0.4 + i / 26);
    fillRound(ctx, 452 - w / 2 + (rng() - 0.5) * 26, y, w, 3, 2, 'rgba(255,205,130,0.45)');
  }
  for (let i = 0; i < 40; i += 1) {
    fillRound(ctx, rng() * 590, 306 + rng() * 130, 16 + rng() * 26, 2.6, 2, 'rgba(255,255,255,0.16)');
  }
  // Lighthouse on rocks, right
  poly(ctx, [[492, 452], [520, 392], [576, 392], [600, 452]], '#3a2c50');
  poly(ctx, [[516, 452], [540, 404], [584, 410], [600, 452]], '#46355e');
  poly(ctx, [[532, 396], [538, 268], [562, 268], [568, 396]], '#f4ead8');
  poly(ctx, [[534, 356], [536, 322], [564, 322], [566, 356]], '#d64545');
  poly(ctx, [[537, 296], [538, 272], [562, 272], [563, 296]], '#d64545');
  fillRound(ctx, 530, 244, 40, 26, 4, d.has('lamp') ? '#4a4066' : '#ffe9a3');
  poly(ctx, [[526, 246], [550, 222], [574, 246]], '#2c1e44');
  if (!d.has('lamp')) poly(ctx, [[530, 252], [372, 300], [382, 330], [530, 264]], 'rgba(255,233,163,0.20)');
  fillRound(ctx, 544, 366, 12, 20, 5, '#2c1e44');
  // Big sailboat, left-centre
  line(ctx, 196, 268, 196, 392, '#3a2a20', 5);
  poly(ctx, [[202, 276], [202, 382], [268, 382]], '#fff3dd');
  poly(ctx, [[202, 330], [202, 382], [244, 382]], d.has('sail') ? '#d64545' : '#1f7a72');
  poly(ctx, [[190, 288], [190, 382], [140, 382]], '#f7dcc0');
  if (!d.has('flag')) poly(ctx, [[196, 268], [228, 276], [196, 286]], '#ffb84d');
  poly(ctx, [[128, 392], [282, 392], [258, 424], [152, 424]], '#8a4a2e');
  fillRound(ctx, 128, 386, 154, 10, 4, '#a85f3a');
  person(ctx, 258, 390, 0.85, '#e8b08a', '#1f7a72', '#2c3a5e', '#ffb84d');
  // Small boat
  line(ctx, 368, 330, 368, 404, '#3a2a20', 4);
  poly(ctx, [[373, 338], [373, 400], [412, 400]], '#ffe9c9');
  poly(ctx, [[330, 404], [424, 404], [406, 428], [348, 428]], '#5e7a8a');
  // Dock
  ctx.fillStyle = '#6e4630';
  ctx.fillRect(0, 452, 600, 68);
  for (let x = 0; x < 600; x += 46) line(ctx, x, 452, x, 520, 'rgba(0,0,0,0.22)', 3);
  ctx.fillStyle = '#7d5238';
  ctx.fillRect(0, 452, 600, 10);
  for (const x of [40, 300, 470]) fillRound(ctx, x, 430, 12, 34, 4, '#54341f');
  // Crates and barrels
  fillRound(ctx, 56, 404, 48, 48, 4, '#a8763e');
  line(ctx, 56, 404, 104, 452, '#7d5527', 4); line(ctx, 104, 404, 56, 452, '#7d5527', 4);
  fillRound(ctx, 104, 420, 40, 34, 4, '#96682f');
  const barrel = (x, y) => { fillRound(ctx, x, y, 34, 46, 9, '#8a5a34'); line(ctx, x, y + 12, x + 34, y + 12, '#5e3c20', 4); line(ctx, x, y + 34, x + 34, y + 34, '#5e3c20', 4); };
  barrel(160, 408);
  if (!d.has('barrel')) barrel(198, 408);
  barrel(236, 414);
  // Lamp post and cat
  line(ctx, 330, 452, 330, 356, '#2c1e44', 6);
  circle(ctx, 330, 346, 13, '#ffe9a3');
  circle(ctx, 330, 346, 21, 'rgba(255,233,163,0.28)');
  poly(ctx, [[314, 340], [346, 340], [330, 322]], '#2c1e44');
  if (!d.has('cat')) {
    ellipse(ctx, 418, 466, 22, 12, '#2c2438');
    circle(ctx, 438, 456, 11, '#2c2438');
    poly(ctx, [[431, 450], [433, 438], [439, 448]], '#2c2438');
    poly(ctx, [[440, 448], [446, 438], [448, 450]], '#2c2438');
    ctx.beginPath(); ctx.arc(398, 452, 14, Math.PI * 0.9, Math.PI * 1.7);
    ctx.strokeStyle = '#2c2438'; ctx.lineWidth = 6; ctx.stroke();
    circle(ctx, 441, 455, 2, '#ffd98a');
  }
  person(ctx, 492, 486, 0.95, '#c98a5e', '#d64545', '#33304e');
}

function paintMarket(ctx, d) {
  skyGradient(ctx, 600, 520, [[0, '#aee3f5'], [0.55, '#fdf3d8'], [1, '#fdeec9']]);
  circle(ctx, 84, 70, 34, '#ffd94d');
  cloud(ctx, 240, 62, 0.9, 'rgba(255,255,255,0.92)');
  cloud(ctx, 470, 48, 0.75, 'rgba(255,255,255,0.85)');
  // Clock tower behind
  fillRound(ctx, 492, 96, 64, 210, 6, '#e8c39a');
  poly(ctx, [[484, 100], [524, 52], [564, 100]], '#b84a4a');
  circle(ctx, 524, 140, 24, '#fff7e8');
  circle(ctx, 524, 140, 24, 'rgba(0,0,0,0)');
  ctx.beginPath(); ctx.arc(524, 140, 24, 0, Math.PI * 2); ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 4; ctx.stroke();
  line(ctx, 524, 140, 524, 124, '#33304e', 4);
  if (d.has('clock')) line(ctx, 524, 140, 540, 148, '#33304e', 4);
  else line(ctx, 524, 140, 512, 150, '#33304e', 4);
  fillRound(ctx, 510, 196, 28, 44, 12, '#8a5a34');
  fillRound(ctx, 506, 258, 36, 48, 4, '#c98a5e');
  // Houses row
  fillRound(ctx, 0, 170, 150, 150, 4, '#f7dcc0');
  poly(ctx, [[-8, 172], [75, 118], [158, 172]], '#c96f4a');
  fillRound(ctx, 26, 200, 34, 42, 4, '#7ab5c9'); fillRound(ctx, 92, 200, 34, 42, 4, '#7ab5c9');
  fillRound(ctx, 330, 186, 140, 134, 4, '#f2c9a0');
  poly(ctx, [[322, 188], [400, 140], [478, 188]], '#a85f3a');
  fillRound(ctx, 356, 214, 32, 40, 4, '#7ab5c9'); fillRound(ctx, 414, 214, 32, 40, 4, '#7ab5c9');
  // Bunting across the top
  const flagColors = ['#d64545', '#ffb84d', '#1f7a72', '#5a7ac9', '#e2672a'];
  ctx.beginPath(); ctx.moveTo(0, 128); ctx.quadraticCurveTo(300, 196, 600, 118);
  ctx.strokeStyle = 'rgba(60,40,30,0.55)'; ctx.lineWidth = 2.5; ctx.stroke();
  for (let i = 0; i < 13; i += 1) {
    if (d.has('bunting') && i === 6) continue;
    const t = (i + 0.5) / 13;
    const x = 600 * t;
    const y = 128 * (1 - t) * (1 - t) + 2 * 196 * t * (1 - t) + 118 * t * t;
    poly(ctx, [[x - 13, y], [x + 13, y], [x, y + 26]], flagColors[i % flagColors.length]);
  }
  // Ground
  ctx.fillStyle = '#e8d3ac'; ctx.fillRect(0, 430, 600, 90);
  for (let x = 12; x < 600; x += 54) ellipse(ctx, x, 472 + (x % 3) * 12, 22, 6, 'rgba(160,120,70,0.25)');
  // Left stall: fruit
  fillRound(ctx, 36, 322, 210, 14, 4, '#8a5a34');
  fillRound(ctx, 48, 336, 14, 104, 4, '#6e4630'); fillRound(ctx, 220, 336, 14, 104, 4, '#6e4630');
  for (let i = 0; i < 6; i += 1) {
    poly(ctx, [[26 + i * 40, 310], [34 + i * 40, 238], [58 + i * 40, 238], [66 + i * 40, 310]], i % 2 ? '#fff3dd' : (d.has('awning') ? '#1f7a72' : '#d64545'));
  }
  fillRound(ctx, 40, 228, 202, 14, 6, '#8a5a34');
  const pile = (cx, cy, color, leaf) => {
    for (const [dx, dy] of [[-26, 0], [0, 0], [26, 0], [-13, -16], [13, -16], [0, -30]]) {
      circle(ctx, cx + dx, cy + dy, 14, color);
      ellipse(ctx, cx + dx + 5, cy + dy - 13, 6, 3.4, leaf, -0.6);
    }
  };
  pile(92, 314, d.has('apples') ? '#7ac74f' : '#d64545', '#3f7a34');
  pile(168, 314, '#ffb84d', '#3f7a34');
  fillRound(ctx, 52, 440, 52, 40, 4, '#a8763e');
  circle(ctx, 66, 438, 13, '#e2672a'); circle(ctx, 92, 438, 13, '#e2672a');
  if (!d.has('pumpkin')) { circle(ctx, 79, 424, 14, '#e2672a'); fillRound(ctx, 76, 404, 6, 10, 3, '#3f7a34'); }
  // Right stall: bread and flowers
  fillRound(ctx, 330, 322, 216, 14, 4, '#8a5a34');
  fillRound(ctx, 342, 336, 14, 104, 4, '#6e4630'); fillRound(ctx, 520, 336, 14, 104, 4, '#6e4630');
  for (let i = 0; i < 6; i += 1) {
    poly(ctx, [[320 + i * 40, 310], [328 + i * 40, 238], [352 + i * 40, 238], [360 + i * 40, 310]], i % 2 ? '#fff3dd' : '#1f7a72');
  }
  fillRound(ctx, 334, 228, 208, 14, 6, '#8a5a34');
  for (let i = 0; i < 4; i += 1) ellipse(ctx, 372 + i * 42, 304, 19, 12, '#e0a458', -0.15);
  for (let i = 0; i < 5; i += 1) {
    const x = 356 + i * 40;
    line(ctx, x, 368, x, 342, '#3f7a34', 3);
    circle(ctx, x, 336, 9, d.has('flowers') && i === 2 ? '#5a7ac9' : ['#e2672a', '#d6457a', '#ffb84d', '#d6457a', '#e2672a'][i]);
    circle(ctx, x, 336, 3.4, '#fff3dd');
  }
  // Hanging sign between stalls
  line(ctx, 288, 238, 288, 262, '#6e4630', 4);
  fillRound(ctx, 258, 262, 60, 46, 8, '#8a5a34');
  fillRound(ctx, 264, 268, 48, 34, 6, '#fff3dd');
  if (d.has('sign')) { circle(ctx, 288, 285, 11, '#f2c94c'); circle(ctx, 294, 281, 9, '#fff3dd'); }
  else star(ctx, 288, 285, 13, '#e2672a');
  // People and bicycle
  person(ctx, 282, 478, 1, '#e8b08a', '#5a7ac9', '#33304e', d.has('hat') ? '#d64545' : '#ffb84d');
  person(ctx, 140, 486, 0.92, '#8a5a3a', '#e2672a', '#4a3a5e');
  fillRound(ctx, 152, 438, 30, 24, 5, '#c98a5e');
  const wheel = (x) => { ctx.beginPath(); ctx.arc(x, 478, 24, 0, Math.PI * 2); ctx.strokeStyle = '#33304e'; ctx.lineWidth = 4; ctx.stroke(); circle(ctx, x, 478, 4, '#33304e'); };
  wheel(448); wheel(522);
  line(ctx, 448, 478, 484, 440, '#b84a4a', 5); line(ctx, 484, 440, 522, 478, '#b84a4a', 5);
  line(ctx, 484, 440, 478, 478, '#b84a4a', 5); line(ctx, 448, 478, 478, 478, '#b84a4a', 5);
  line(ctx, 522, 478, 514, 434, '#33304e', 5); line(ctx, 502, 432, 526, 432, '#33304e', 5);
  fillRound(ctx, 468, 428, 34, 10, 5, '#33304e');
}

function paintGarden(ctx, d) {
  skyGradient(ctx, 600, 520, [[0, '#8fd0f0'], [0.5, '#cdeffd'], [1, '#eafbe7']]);
  circle(ctx, 528, 66, 32, '#ffd94d');
  cloud(ctx, 130, 66, 0.95, 'rgba(255,255,255,0.95)');
  if (!d.has('cloud')) cloud(ctx, 348, 48, 0.7, 'rgba(255,255,255,0.9)');
  bird(ctx, 250, 108, 0.85, '#3a5a7a');
  bird(ctx, 310, 88, 0.7, '#3a5a7a');
  // House behind
  fillRound(ctx, 404, 196, 164, 150, 6, '#fdf0d5');
  poly(ctx, [[392, 200], [486, 132], [580, 200]], '#b84a4a');
  fillRound(ctx, 466, 272, 40, 74, 6, '#8a5a34');
  circle(ctx, 498, 310, 4, '#ffd94d');
  fillRound(ctx, 424, 224, 36, 40, 4, '#aee3f5');
  fillRound(ctx, 516, 224, 36, 40, 4, '#aee3f5');
  fillRound(ctx, 424, 224, 36, 12, 4, d.has('curtain') ? '#1f7a72' : '#e2672a');
  fillRound(ctx, 516, 224, 36, 12, 4, '#e2672a');
  fillRound(ctx, 520, 150, 24, 44, 4, '#c98a5e');
  // Fence
  ctx.fillStyle = '#f4ead8';
  for (let x = 6; x < 400; x += 34) {
    if (d.has('fence') && x === 210) continue;
    poly(ctx, [[x, 330], [x + 11, 312], [x + 22, 330], [x + 22, 384], [x, 384]], '#f4ead8');
  }
  ctx.fillRect(0, 338, 400, 8); ctx.fillRect(0, 364, 400, 8);
  // Lawn
  const lawn = ctx.createLinearGradient(0, 374, 0, 520);
  lawn.addColorStop(0, '#7ac74f'); lawn.addColorStop(1, '#4e9a3f');
  ctx.fillStyle = lawn; ctx.fillRect(0, 374, 600, 146);
  const rng = seededRandom(11);
  for (let i = 0; i < 90; i += 1) {
    const x = rng() * 600; const y = 386 + rng() * 128;
    line(ctx, x, y, x + 3, y - 9, 'rgba(30,90,40,0.5)', 2);
  }
  // Big tree left
  tree(ctx, 96, 420, 1.9, '#6e4630', '#3f9a4f', '#2e7a3e');
  for (const [x, y] of [[58, 262], [128, 238], [96, 300], [150, 286], [44, 312]]) circle(ctx, x, y, 8, '#d64545');
  // Swing from the tree
  line(ctx, 168, 300, 168, 392, '#8a5a34', 3);
  line(ctx, 206, 312, 206, 392, '#8a5a34', 3);
  fillRound(ctx, 158, 392, 58, 9, 4, '#a8763e');
  // Kite
  const kiteColor = d.has('kite') ? '#5a7ac9' : '#e2672a';
  poly(ctx, [[300, 128], [336, 168], [300, 226], [264, 168]], kiteColor);
  poly(ctx, [[300, 128], [336, 168], [300, 168]], 'rgba(255,255,255,0.35)');
  line(ctx, 300, 226, 252, 330, 'rgba(60,60,80,0.6)', 2);
  for (let i = 0; i < 4; i += 1) {
    const x = 292 - i * 11; const y = 244 + i * 24;
    poly(ctx, [[x - 9, y], [x + 9, y + 6], [x - 2, y + 12]], ['#d64545', '#ffb84d', '#1f7a72', '#d6457a'][i]);
  }
  // Picnic blanket
  poly(ctx, [[196, 470], [420, 470], [452, 516], [168, 516]], '#d64545');
  poly(ctx, [[228, 470], [262, 470], [252, 516], [214, 516]], '#fff3dd');
  poly(ctx, [[330, 470], [364, 470], [382, 516], [344, 516]], '#fff3dd');
  // Basket, jug, plates, book
  fillRound(ctx, 238, 428, 62, 42, 7, '#c98a5e');
  ctx.beginPath(); ctx.arc(269, 430, 26, Math.PI, 0); ctx.strokeStyle = '#a8763e'; ctx.lineWidth = 6; ctx.stroke();
  fillRound(ctx, 232, 424, 74, 12, 6, '#a8763e');
  fillRound(ctx, 332, 420, 30, 50, 8, 'rgba(255,255,255,0.75)');
  fillRound(ctx, 335, d.has('jug') ? 446 : 432, 24, d.has('jug') ? 21 : 35, 6, '#ffd94d');
  circle(ctx, 347, 416, 9, '#ffb84d');
  ellipse(ctx, 392, 486, 24, 9, '#fff7e8');
  circle(ctx, 384, 482, 8, '#d64545'); circle(ctx, 400, 482, 8, '#e2672a');
  if (!d.has('apple')) circle(ctx, 392, 474, 8, '#7ac74f');
  fillRound(ctx, 206, 486, 40, 28, 3, d.has('book') ? '#1f7a72' : '#5a3a8a');
  fillRound(ctx, 211, 490, 30, 20, 2, '#fff7e8');
  // Dog
  ellipse(ctx, 492, 470, 34, 19, '#e8c39a');
  circle(ctx, 526, 454, 17, '#e8c39a');
  ellipse(ctx, 518, 442, 8, 14, '#c98a5e', 0.4);
  circle(ctx, 532, 452, 3, '#241a33');
  ellipse(ctx, 540, 462, 9, 6, '#f7e3c2');
  line(ctx, 462, 458, 440, 436, '#e8c39a', 8);
  line(ctx, 472, 484, 470, 502, '#e8c39a', 8); line(ctx, 512, 484, 514, 502, '#e8c39a', 8);
  ctx.beginPath(); ctx.arc(516, 464, 13, Math.PI * 0.15, Math.PI * 0.85);
  ctx.strokeStyle = d.has('collar') ? '#5a7ac9' : '#d64545'; ctx.lineWidth = 6; ctx.stroke();
  // Flower beds and butterflies
  const bed = (cx, cy, colors) => {
    ellipse(ctx, cx, cy, 74, 17, '#3f7a34');
    const r = seededRandom(cx);
    for (let i = 0; i < 16; i += 1) {
      const x = cx - 62 + r() * 124; const y = cy - 8 + r() * 14;
      circle(ctx, x, y, 6, colors[i % colors.length]);
      circle(ctx, x, y, 2.2, '#fff3dd');
    }
  };
  bed(96, 500, d.has('flowers') ? ['#5a7ac9', '#8ab5e8', '#5a7ac9'] : ['#d6457a', '#ffb84d', '#e2672a']);
  bed(520, 404, ['#d6457a', '#fff3dd', '#ffb84d']);
  const butterfly = (x, y, color) => {
    ellipse(ctx, x - 9, y, 10, 6, color, -0.6);
    ellipse(ctx, x + 9, y, 10, 6, color, 0.6);
    line(ctx, x, y - 6, x, y + 7, '#33304e', 3);
  };
  butterfly(420, 330, '#d6457a');
  if (!d.has('butterfly')) butterfly(180, 356, '#5a7ac9');
  person(ctx, 448, 500, 0.9, '#e8b08a', '#ffb84d', '#1f7a72', '#fff3dd');
}

function paintFestival(ctx, d) {
  skyGradient(ctx, 600, 520, [[0, '#171233'], [0.6, '#2c1e55'], [1, '#45306e']]);
  const rng = seededRandom(23);
  for (let i = 0; i < 90; i += 1) {
    const x = rng() * 600; const y = rng() * 300;
    if (d.has('star') && x > 120 && x < 150 && y > 60 && y < 90) continue;
    circle(ctx, x, y, rng() * 1.8 + 0.7, 'rgba(255,247,232,0.85)');
  }
  star(ctx, 135, 75, 7, '#ffe9a3');
  if (d.has('moon')) { circle(ctx, 520, 72, 30, '#f7ead0'); circle(ctx, 506, 64, 26, '#241a47'); }
  else { circle(ctx, 520, 72, 30, '#f7ead0'); circle(ctx, 534, 64, 26, '#241a47'); }
  // Fireworks
  const firework = (cx, cy, color, r) => {
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2;
      line(ctx, cx + Math.cos(a) * r * 0.35, cy + Math.sin(a) * r * 0.35, cx + Math.cos(a) * r, cy + Math.sin(a) * r, color, 3);
      circle(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 3, color);
    }
    circle(ctx, cx, cy, 4, '#fff7e8');
  };
  firework(120, 130, d.has('firework') ? '#5ac9c0' : '#ff8ab5', 52);
  firework(330, 84, '#ffd94d', 38);
  // Ferris wheel
  const hubX = 150; const hubY = 300; const wheelR = 128;
  ctx.beginPath(); ctx.arc(hubX, hubY, wheelR, 0, Math.PI * 2);
  ctx.strokeStyle = '#8ab5e8'; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.arc(hubX, hubY, wheelR * 0.62, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(138,181,232,0.6)'; ctx.lineWidth = 3; ctx.stroke();
  const cabinColors = ['#d64545', '#ffb84d', '#1f7a72', '#d6457a', '#5a7ac9', '#e2672a', '#7ac74f', '#b45ac9'];
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    const x = hubX + Math.cos(a) * wheelR;
    const y = hubY + Math.sin(a) * wheelR;
    line(ctx, hubX, hubY, x, y, 'rgba(138,181,232,0.75)', 3);
    const color = d.has('cabin') && i === 2 ? '#f7ead0' : cabinColors[i];
    fillRound(ctx, x - 17, y - 4, 34, 28, 8, color);
    fillRound(ctx, x - 11, y + 2, 22, 12, 4, '#ffe9a3');
  }
  line(ctx, hubX, hubY, hubX - 62, 470, '#5a7ac9', 8);
  line(ctx, hubX, hubY, hubX + 62, 470, '#5a7ac9', 8);
  circle(ctx, hubX, hubY, 14, '#ffd94d');
  if (!d.has('wheelFlag')) poly(ctx, [[hubX, hubY - wheelR - 26], [hubX + 30, hubY - wheelR - 17], [hubX, hubY - wheelR - 8]], '#d64545');
  line(ctx, hubX, hubY - wheelR - 28, hubX, hubY - wheelR, '#8ab5e8', 3);
  // String lights
  const stringLights = (y0, sag, skipIndex) => {
    ctx.beginPath(); ctx.moveTo(300, y0); ctx.quadraticCurveTo(450, y0 + sag * 2, 600, y0 - 16);
    ctx.strokeStyle = 'rgba(255,233,163,0.5)'; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 11; i += 1) {
      if (skipIndex === i) continue;
      const t = (i + 0.5) / 11;
      const x = 300 + 300 * t;
      const y = y0 * (1 - t) * (1 - t) + 2 * (y0 + sag * 2) * t * (1 - t) + (y0 - 16) * t * t;
      circle(ctx, x, y + 8, 9, 'rgba(255,217,77,0.30)');
      circle(ctx, x, y + 8, 5, ['#ffd94d', '#ff8ab5', '#5ac9c0', '#ffb84d'][i % 4]);
    }
  };
  stringLights(150, 34, d.has('bulb') ? 5 : -1);
  stringLights(216, 28, -1);
  // Stalls right
  const stall = (x, roof, signColor) => {
    fillRound(ctx, x, 356, 128, 114, 6, '#3a2a5e');
    poly(ctx, [[x - 10, 360], [x + 64, 306], [x + 138, 360]], roof);
    fillRound(ctx, x + 14, 386, 100, 52, 5, '#ffe9c9');
    for (let i = 0; i < 4; i += 1) circle(ctx, x + 32 + i * 24, 412, 9, ['#d64545', '#ffb84d', '#1f7a72', '#d6457a'][i]);
    fillRound(ctx, x + 34, 318, 60, 26, 7, signColor);
    star(ctx, x + 64, 331, 9, '#fff7e8');
  };
  stall(330, '#b84a4a', d.has('sign') ? '#1f7a72' : '#e2672a');
  stall(468, '#1f7a72', '#5a7ac9');
  // Banner
  fillRound(ctx, 316, 248, 252, 40, 10, '#d64545');
  const bannerStars = d.has('banner') ? 4 : 5;
  for (let i = 0; i < bannerStars; i += 1) star(ctx, 352 + i * 46, 268, 12, '#ffe9a3');
  // Lanterns on poles
  const lantern = (x, color) => {
    line(ctx, x, 470, x, 380, '#241a47', 6);
    ellipse(ctx, x, 362, 17, 22, color);
    ellipse(ctx, x, 362, 17, 22, 'rgba(255,255,255,0.0)');
    line(ctx, x - 17, 362, x + 17, 362, 'rgba(0,0,0,0.18)', 3);
    circle(ctx, x, 362, 26, 'rgba(255,190,110,0.18)');
  };
  lantern(300, d.has('lantern') ? '#5ac9c0' : '#ff8a5a');
  lantern(584, '#ffb84d');
  // Ground and crowd silhouettes
  ctx.fillStyle = '#241a47'; ctx.fillRect(0, 470, 600, 50);
  person(ctx, 356, 506, 0.95, '#e8b08a', '#d6457a', '#2c2a55');
  if (!d.has('balloon')) {
    line(ctx, 372, 462, 392, 410, 'rgba(255,247,232,0.7)', 2);
    ellipse(ctx, 396, 388, 17, 21, '#5ac9c0');
    poly(ctx, [[392, 408], [400, 408], [396, 416]], '#3a9a92');
  }
  person(ctx, 452, 510, 0.9, '#8a5a3a', '#ffb84d', '#2c2a55', '#d64545');
  person(ctx, 70, 508, 0.92, '#c98a5e', '#5a7ac9', '#2c2a55');
  person(ctx, 540, 508, 0.88, '#e8b08a', '#1f7a72', '#2c2a55');
}

function paintStation(ctx, d) {
  skyGradient(ctx, 600, 520, [[0, '#7ab5e8'], [0.55, '#cde8fb'], [1, '#eef7ff']]);
  cloud(ctx, 110, 60, 0.9, 'rgba(255,255,255,0.95)');
  if (!d.has('cloud')) cloud(ctx, 420, 44, 0.75, 'rgba(255,255,255,0.9)');
  bird(ctx, 262, 84, 0.85, '#3a5a7a');
  if (!d.has('bird')) bird(ctx, 318, 64, 0.7, '#3a5a7a');
  // Mountains
  poly(ctx, [[-20, 330], [140, 120], [300, 330]], '#6a7fa8');
  poly(ctx, [[104, 168], [140, 120], [178, 168], [156, 156], [140, 172], [122, 156]], '#ffffff');
  poly(ctx, [[180, 330], [380, 96], [580, 330]], '#7d92ba');
  if (d.has('snow')) poly(ctx, [[356, 128], [380, 96], [404, 128], [390, 118], [380, 132], [368, 118]], '#ffffff');
  else poly(ctx, [[330, 160], [380, 96], [432, 160], [406, 144], [380, 168], [352, 144]], '#ffffff');
  poly(ctx, [[420, 330], [540, 190], [640, 330]], '#5e739c');
  poly(ctx, [[512, 222], [540, 190], [568, 222], [552, 212], [540, 226], [526, 212]], '#ffffff');
  // Pine forest band
  const pine = (x, y, s) => {
    fillRound(ctx, x - 3 * s, y - 16 * s, 6 * s, 16 * s, 2, '#5e3c20');
    poly(ctx, [[x - 20 * s, y - 12 * s], [x, y - 58 * s], [x + 20 * s, y - 12 * s]], '#2e6e4e');
    poly(ctx, [[x - 15 * s, y - 34 * s], [x, y - 74 * s], [x + 15 * s, y - 34 * s]], '#35805a');
  };
  pine(36, 352, 1.1); pine(84, 358, 0.9);
  if (!d.has('pine')) pine(128, 354, 1.15);
  pine(548, 356, 1.05); pine(588, 350, 0.9);
  // Station building
  fillRound(ctx, 404, 252, 176, 118, 6, '#f2e3c2');
  poly(ctx, [[392, 256], [492, 204], [592, 256]], '#8a4a3a');
  fillRound(ctx, 428, 286, 34, 42, 4, '#aee3f5');
  fillRound(ctx, 522, 286, 34, 42, 4, d.has('window') ? '#4a5a72' : '#ffe9a3');
  fillRound(ctx, 478, 300, 32, 70, 6, '#6e4630');
  circle(ctx, 492, 262, 17, '#fff7e8');
  ctx.beginPath(); ctx.arc(492, 262, 17, 0, Math.PI * 2); ctx.strokeStyle = '#6e4630'; ctx.lineWidth = 3.5; ctx.stroke();
  line(ctx, 492, 262, 492, 250, '#33304e', 3.5);
  if (d.has('clock')) line(ctx, 492, 262, 503, 268, '#33304e', 3.5);
  else line(ctx, 492, 262, 482, 269, '#33304e', 3.5);
  // Platform and tracks
  ctx.fillStyle = '#c9b18c';
  ctx.fillRect(0, 402, 600, 52);
  ctx.fillStyle = '#8a7a66'; ctx.fillRect(0, 454, 600, 66);
  for (let x = 8; x < 600; x += 42) fillRound(ctx, x, 486, 26, 9, 3, '#5e4a36');
  line(ctx, 0, 482, 600, 482, '#d8dee8', 5);
  line(ctx, 0, 500, 600, 500, '#d8dee8', 5);
  // Train
  const smokePuffs = d.has('smoke') ? 2 : 4;
  for (let i = 0; i < smokePuffs; i += 1) {
    circle(ctx, 96 - i * 26, 238 - i * 24, 15 + i * 6, 'rgba(255,255,255,0.88)');
  }
  fillRound(ctx, 52, 300, 120, 92, 12, '#2e6e5e');
  fillRound(ctx, 52, 300, 120, 26, 12, '#35805a');
  fillRound(ctx, 78, 262, 26, 44, 6, '#33304e');
  fillRound(ctx, 72, 254, 38, 14, 6, '#241a33');
  fillRound(ctx, 122, 322, 38, 38, 6, '#ffe9a3');
  circle(ctx, 60, 356, 11, '#ffd94d');
  fillRound(ctx, 172, 312, 150, 80, 10, '#b84a4a');
  fillRound(ctx, 172, 312, 150, 22, 10, '#c95a5a');
  for (let i = 0; i < 3; i += 1) {
    fillRound(ctx, 188 + i * 46, 344, 34, 32, 6, d.has('carriage') && i === 1 ? '#4a5a72' : '#ffe9a3');
  }
  const wheel = (x, r) => {
    circle(ctx, x, 404, r, '#33304e');
    circle(ctx, x, 404, r * 0.45, '#8a93a8');
    line(ctx, x - r, 404, x + r, 404, '#8a93a8', 3);
    line(ctx, x, 404 - r, x, 404 + r, '#8a93a8', 3);
  };
  wheel(88, 21); wheel(142, 15); wheel(204, 16); wheel(292, 16);
  // Signal
  line(ctx, 356, 402, 356, 300, '#33304e', 6);
  fillRound(ctx, 342, 252, 28, 52, 8, '#241a33');
  circle(ctx, 356, 266, 8, d.has('signal') ? '#5a2a2a' : '#ff5a5a');
  circle(ctx, 356, 290, 8, d.has('signal') ? '#4fe07a' : '#1e4a2e');
  // Station sign
  line(ctx, 452, 402, 452, 330, '#6e4630', 6);
  fillRound(ctx, 404, 300, 96, 34, 8, '#2e6e5e');
  text(ctx, d.has('sign') ? 'ALPINA' : 'ALPINE', 452, 318, 19, '#fff7e8');
  // Luggage and conductor
  fillRound(ctx, 500, 372, 44, 32, 6, d.has('suitcase') ? '#5a7ac9' : '#b84a4a');
  line(ctx, 500, 388, 544, 388, 'rgba(0,0,0,0.25)', 4);
  fillRound(ctx, 514, 360, 16, 12, 5, '#6e4630');
  fillRound(ctx, 552, 382, 36, 24, 6, '#e0a458');
  person(ctx, 392, 448, 0.95, '#e8b08a', '#2e4a72', '#241a33', d.has('hat') ? '#d64545' : '#2e4a72');
  circle(ctx, 414, 402, 9, d.has('lamp') ? '#8a93a8' : '#ffe9a3');
  line(ctx, 408, 392, 402, 414, '#33304e', 4);
}

export const LEVELS = [
  {
    id: 'harbor', name: 'Harbor at Dusk', sub: 'Boats, a lighthouse and one sleepy cat', seconds: 150, paint: paintHarbor,
    diffs: [
      { id: 'sun', x: 452, y: 182, r: 52, label: 'the sun sits lower' },
      { id: 'gull', x: 210, y: 152, r: 34, label: 'a gull is missing' },
      { id: 'sail', x: 222, y: 356, r: 40, label: 'the sail stripe changed colour' },
      { id: 'flag', x: 212, y: 276, r: 34, label: 'the mast flag is gone' },
      { id: 'lamp', x: 550, y: 256, r: 40, label: 'the lighthouse lamp is out' },
      { id: 'barrel', x: 215, y: 430, r: 36, label: 'a barrel is missing' },
      { id: 'cat', x: 422, y: 458, r: 40, label: 'the dock cat wandered off' },
    ],
  },
  {
    id: 'market', name: 'Morning Market', sub: 'Fruit stalls, bunting and fresh bread', seconds: 150, paint: paintMarket,
    diffs: [
      { id: 'clock', x: 524, y: 140, r: 36, label: 'the tower clock tells another time' },
      { id: 'bunting', x: 300, y: 176, r: 36, label: 'a bunting flag is missing' },
      { id: 'awning', x: 86, y: 272, r: 44, label: 'the awning stripes changed colour' },
      { id: 'apples', x: 92, y: 300, r: 44, label: 'the apples turned green' },
      { id: 'sign', x: 288, y: 285, r: 38, label: 'the hanging sign changed its mark' },
      { id: 'flowers', x: 436, y: 336, r: 34, label: 'one flower changed colour' },
      { id: 'pumpkin', x: 79, y: 424, r: 36, label: 'the top pumpkin is gone' },
      { id: 'hat', x: 282, y: 404, r: 34, label: 'a hat changed colour' },
    ],
  },
  {
    id: 'garden', name: 'Garden Picnic', sub: 'A kite, a dog and lemonade in the sun', seconds: 150, paint: paintGarden,
    diffs: [
      { id: 'cloud', x: 348, y: 48, r: 48, label: 'a cloud drifted away' },
      { id: 'kite', x: 300, y: 172, r: 48, label: 'the kite changed colour' },
      { id: 'curtain', x: 442, y: 230, r: 34, label: 'a curtain changed colour' },
      { id: 'fence', x: 221, y: 348, r: 36, label: 'a fence plank is missing' },
      { id: 'butterfly', x: 180, y: 356, r: 34, label: 'a butterfly is missing' },
      { id: 'jug', x: 347, y: 444, r: 36, label: 'the lemonade jug is emptier' },
      { id: 'apple', x: 392, y: 478, r: 34, label: 'an apple is missing from the plate' },
      { id: 'book', x: 226, y: 500, r: 34, label: 'the book cover changed colour' },
      { id: 'collar', x: 516, y: 466, r: 36, label: 'the dog collar changed colour' },
      { id: 'flowers', x: 96, y: 500, r: 52, label: 'the flower bed changed colour' },
    ],
  },
  {
    id: 'festival', name: 'Night Festival', sub: 'Ferris wheel, lanterns and fireworks', seconds: 140, paint: paintFestival,
    diffs: [
      { id: 'moon', x: 520, y: 72, r: 42, label: 'the moon flipped' },
      { id: 'star', x: 135, y: 75, r: 32, label: 'the bright star is gone' },
      { id: 'firework', x: 120, y: 130, r: 52, label: 'a firework changed colour' },
      { id: 'cabin', x: 108, y: 428, r: 40, label: 'a ferris cabin changed colour' },
      { id: 'wheelFlag', x: 165, y: 155, r: 36, label: 'the wheel flag is missing' },
      { id: 'bulb', x: 450, y: 196, r: 36, label: 'a string-light bulb is out' },
      { id: 'banner', x: 536, y: 268, r: 38, label: 'the banner lost a star' },
      { id: 'sign', x: 394, y: 331, r: 38, label: 'a stall sign changed colour' },
      { id: 'lantern', x: 300, y: 362, r: 38, label: 'a lantern changed colour' },
      { id: 'balloon', x: 396, y: 392, r: 40, label: 'the balloon floated away' },
    ],
  },
  {
    id: 'station', name: 'Mountain Station', sub: 'The Alpine express is about to leave', seconds: 160, paint: paintStation,
    diffs: [
      { id: 'cloud', x: 420, y: 44, r: 48, label: 'a cloud is missing' },
      { id: 'bird', x: 318, y: 64, r: 32, label: 'a bird is missing' },
      { id: 'snow', x: 380, y: 132, r: 52, label: 'the snowcap shrank' },
      { id: 'pine', x: 128, y: 316, r: 44, label: 'a pine tree is missing' },
      { id: 'smoke', x: 60, y: 196, r: 48, label: 'the smoke puffs thinned out' },
      { id: 'carriage', x: 251, y: 360, r: 36, label: 'a carriage window went dark' },
      { id: 'signal', x: 356, y: 278, r: 38, label: 'the signal turned green' },
      { id: 'clock', x: 492, y: 262, r: 32, label: 'the station clock changed' },
      { id: 'window', x: 539, y: 307, r: 34, label: 'a station window went dark' },
      { id: 'sign', x: 452, y: 317, r: 48, label: 'the station sign is misspelled' },
      { id: 'suitcase', x: 522, y: 388, r: 38, label: 'a suitcase changed colour' },
      { id: 'hat', x: 392, y: 374, r: 34, label: 'the conductor hat changed colour' },
      { id: 'lamp', x: 414, y: 402, r: 32, label: 'the conductor lamp is out' },
    ],
  },
];

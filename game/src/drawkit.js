// Small canvas drawing kit shared by every scene painter: rounded shapes,
// soft shadows, gradients and seeded scatter so both panels render the same
// picture except for the deliberate differences.
export function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}
export function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}
export function fillRound(ctx, x, y, w, h, r, color) {
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}
export function circle(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}
export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}
export function poly(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}
export function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}
export function skyGradient(ctx, w, h, stops) {
  const gradient = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) gradient.addColorStop(at, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
}
export function softShadow(ctx, x, y, rx, ry, alpha = 0.18) {
  ellipse(ctx, x, y, rx, ry, `rgba(20,12,40,${alpha})`);
}
export function text(ctx, value, x, y, size, color, align = 'center', weight = 'bold') {
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(value, x, y);
}
export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 46 * scale, 17 * scale, color);
  ellipse(ctx, x - 30 * scale, y + 5 * scale, 30 * scale, 13 * scale, color);
  ellipse(ctx, x + 32 * scale, y + 5 * scale, 32 * scale, 14 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 11 * scale, 30 * scale, 15 * scale, color);
}
export function tree(ctx, x, y, scale, trunk, leaf, leafDark) {
  fillRound(ctx, x - 5 * scale, y - 52 * scale, 10 * scale, 52 * scale, 4 * scale, trunk);
  circle(ctx, x, y - 86 * scale, 38 * scale, leaf);
  circle(ctx, x - 30 * scale, y - 64 * scale, 27 * scale, leafDark);
  circle(ctx, x + 30 * scale, y - 66 * scale, 28 * scale, leaf);
  circle(ctx, x + 4 * scale, y - 108 * scale, 26 * scale, leafDark);
}
export function person(ctx, x, y, scale, skin, shirt, pants, hat = null) {
  line(ctx, x - 3 * scale, y - 26 * scale, x - 8 * scale, y, pants, 7 * scale);
  line(ctx, x + 3 * scale, y - 26 * scale, x + 9 * scale, y, pants, 7 * scale);
  fillRound(ctx, x - 10 * scale, y - 56 * scale, 20 * scale, 32 * scale, 8 * scale, shirt);
  line(ctx, x - 10 * scale, y - 50 * scale, x - 19 * scale, y - 30 * scale, shirt, 6 * scale);
  line(ctx, x + 10 * scale, y - 50 * scale, x + 19 * scale, y - 34 * scale, shirt, 6 * scale);
  circle(ctx, x, y - 66 * scale, 11 * scale, skin);
  if (hat) {
    ellipse(ctx, x, y - 74 * scale, 17 * scale, 5 * scale, hat);
    fillRound(ctx, x - 10 * scale, y - 86 * scale, 20 * scale, 13 * scale, 6 * scale, hat);
  }
}
export function bird(ctx, x, y, scale, color) {
  ctx.beginPath();
  ctx.arc(x - 9 * scale, y, 9 * scale, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 9 * scale, y, 9 * scale, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.6 * scale;
  ctx.lineCap = 'round';
  ctx.stroke();
}
export function star(ctx, x, y, r, color) {
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const radius = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

// Drawings made of dots, in BarbellIQ's language
const mix = (t) => {
  const stops = [[230, 38, 108], [255, 89, 32], [255, 162, 48]], k = Math.min(1.999, Math.max(0, t) * 2), i = Math.floor(k);
  return `rgb(${stops[i].map((c, j) => Math.round(c + (stops[i + 1][j] - c) * (k - i)))})`;
};
const dot = (x, y, fill) => `<circle cx="${x}" cy="${y}" r=".44" fill="${fill}"/>`;

// A weight plate, face on
export const plate = () => {
  const dots = [];
  for (let y = -14.5; y < 15; y++) for (let x = -14.5; x < 15; x++) {
    const r = Math.hypot(x, y);
    if (r < 15.1 && r > 2.4 && !(r > 5.6 && r < 6.7) && !(r > 11 && r < 12)) dots.push(dot(x, y, mix((y + 15) / 30)));
  }
  return `<svg viewBox="-15 -15 30 30" aria-hidden="true">${dots.join('')}</svg>`;
};
// One loaded end of a barbell, side on
export const bar = () => {
  const dots = [], w = 27;
  let x = 3;
  for (const [n, h] of [[7, 30], [4, 20], [3, 12]]) {
    for (let i = 0; i < n; i++) { const edge = i === 0 || i === n - 1 ? 1 : 0; for (let y = -h / 2 + edge; y < h / 2 - edge; y++) dots.push(dot(x + i + .5, y + .5, mix((y + 15) / 30))); }
    x += n + 1;
  }
  const solid = (i) => (i > 2 && i < 10) || (i > 10 && i < 15) || (i > 15 && i < 19);
  for (let i = 0; i < w; i++) if (!solid(i)) dots.push(dot(i + .5, -.5, '#f7f3f2'), dot(i + .5, .5, '#f7f3f2'));
  return `<svg viewBox="0 -15 ${w} 30">${dots.join('')}</svg>`;
};
// Ninety seconds of rest, a third of them gone
export const rest = () => `<svg viewBox="0 0 10 9">${Array.from({ length: 90 }, (_, i) => `<circle cx="${i % 10 + .5}" cy="${Math.floor(i / 10) + .5}" r="${i < 60 ? .42 : .14}" fill="${i < 60 ? mix(1 - i / 90) : '#5a5260'}"/>`).join('')}</svg>`;

// Generated SVG artwork for the sample catalogue: no external images, no real album art.
import { seededRandom } from './random';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// The whole SVG must be URI-encoded: a raw "#" (colors, url(#id)) would cut the data URI short.
const toDataUri = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

const wrap = (text: string, max: number, maxLines = 3): string[] => {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > max) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, maxLines);
};

const palette = (seed: string) => {
  const rand = seededRandom(seed);
  const h1 = Math.floor(rand() * 360);
  const h2 = (h1 + 40 + Math.floor(rand() * 140)) % 360;
  return { rand, from: `hsl(${h1},72%,58%)`, to: `hsl(${h2},68%,30%)` };
};

const shapes = (rand: () => number, pattern?: number): string => {
  const variant = pattern ?? Math.floor(rand() * 4);
  const n = (min: number, max: number) => Math.round(min + rand() * (max - min));
  switch (variant) {
    case 0: // soft circles
      return [0, 1, 2]
        .map(() => `<circle cx="${n(0, 300)}" cy="${n(0, 220)}" r="${n(40, 130)}" fill="#fff" fill-opacity="${(0.08 + rand() * 0.16).toFixed(2)}"/>`)
        .join('');
    case 1: { // concentric rings
      const cx = n(60, 240);
      const cy = n(40, 160);
      return [30, 60, 90, 120, 150]
        .map((r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fff" stroke-opacity="0.2" stroke-width="${n(2, 8)}"/>`)
        .join('');
    }
    case 2: { // diagonal bands
      const angle = n(-50, 50);
      return [0, 1, 2]
        .map((i) => `<rect x="-100" y="${40 + i * 70}" width="500" height="${n(18, 40)}" fill="#fff" fill-opacity="0.14" transform="rotate(${angle} 150 150)"/>`)
        .join('');
    }
    default: { // sun over a striped horizon
      const cy = n(90, 130);
      const lines = [0, 1, 2, 3, 4]
        .map((i) => `<rect x="0" y="${cy + 20 + i * 14}" width="300" height="${6 - i}" fill="#000" fill-opacity="0.18"/>`)
        .join('');
      return `<circle cx="150" cy="${cy}" r="${n(55, 80)}" fill="#fff" fill-opacity="0.28"/>${lines}`;
    }
  }
};

// `pattern` (0-3) picks the background shapes; pass it to spread patterns evenly over a list.
export const coverArt = (seed: string, title: string, subtitle?: string, pattern?: number): string => {
  const { rand, from, to } = palette(seed);
  const big = !subtitle;
  const lines = wrap(title, big ? 12 : 16);
  const size = big ? 34 : 26;
  const bottom = subtitle ? 252 : 270;
  const text = lines
    .map((l, i) => `<text x="22" y="${bottom - (lines.length - 1 - i) * (size + 4)}" font-size="${size}" font-weight="700">${esc(l)}</text>`)
    .join('');
  const sub = subtitle
    ? `<text x="22" y="280" font-size="15" fill-opacity="0.85" letter-spacing="1">${esc(subtitle.toUpperCase())}</text>`
    : '';
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>` +
    `<rect width="300" height="300" fill="url(#g)"/>${shapes(rand, pattern === undefined ? undefined : pattern % 4)}` +
    `<g fill="#fff" font-family="Helvetica, Arial, sans-serif">${text}${sub}</g></svg>`;
  return toDataUri(svg);
};

export const avatarArt = (seed: string, name: string): string => {
  const { from, to } = palette(seed);
  const initials = name
    .split(' ')
    .filter((w) => /[A-Za-z]/.test(w[0]))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300">` +
    `<defs><radialGradient id="g" cx="0.3" cy="0.3" r="0.9"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></radialGradient></defs>` +
    `<rect width="300" height="300" fill="url(#g)"/>` +
    `<text x="150" y="150" dy="0.35em" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="110" font-weight="700" fill="#fff">${esc(initials)}</text></svg>`;
  return toDataUri(svg);
};

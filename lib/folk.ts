/** Small path helpers for the papel picado and mural drawings. */
const r = (n: number) => Math.round(n * 10) / 10;

/** Leaf / petal shape starting at x,y and pointing along `deg`. */
export function petal(x: number, y: number, len: number, width: number, deg: number) {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  const pt = (u: number, v: number) => `${r(x + u * c - v * s)} ${r(y + u * s + v * c)}`;
  return `M${pt(0, 0)}C${pt(len * 0.3, -width)} ${pt(len * 0.8, -width * 0.7)} ${pt(len, 0)}C${pt(len * 0.8, width * 0.7)} ${pt(len * 0.3, width)} ${pt(0, 0)}Z`;
}
export const ring = (x: number, y: number, n: number, from: number, len: number, w: number, offset = 0) =>
  Array.from({ length: n }, (_, i) => {
    const d = offset + (360 / n) * i, a = (d * Math.PI) / 180;
    return petal(x + Math.cos(a) * from, y + Math.sin(a) * from, len, w, d);
  }).join("");
export const dot = (x: number, y: number, q: number) =>
  `M${r(x - q)} ${y}a${q} ${q} 0 1 0 ${2 * q} 0a${q} ${q} 0 1 0 ${-2 * q} 0Z`;
export const diamond = (x: number, y: number, q: number) => `M${x} ${y - q}l${q * 0.7} ${q}l${-q * 0.7} ${q}l${-q * 0.7} ${-q}Z`;

import { diamond, dot, ring } from "@/lib/folk";

const sheet = "M0 0H100V112a10 11 0 0 1-20 0a10 11 0 0 1-20 0a10 11 0 0 1-20 0a10 11 0 0 1-20 0a10 11 0 0 1-20 0Z";
const fringe = [10, 30, 50, 70, 90].map((x) => dot(x, 113, 3.4)).join("") + [20, 40, 60, 80].map((x) => diamond(x, 100, 5)).join("");
const top = [12, 31, 50, 69, 88].map((x) => diamond(x, 12, 4.5)).join("");
const corners = [[14, 30], [86, 30], [14, 84], [86, 84]].map(([x, y]) => ring(x, y, 4, 1.5, 9, 3, 45)).join("");
const designs = [
  ring(50, 57, 8, 7, 22, 6) + dot(50, 57, 4.5) + corners,
  ring(50, 57, 12, 13, 15, 3.4) + ring(50, 57, 6, 2.5, 8, 2.6) + corners,
  ring(50, 57, 4, 3, 26, 9) + ring(50, 57, 4, 8, 15, 4, 45) + corners,
];
const colors = ["#C4286B", "#F0922B", "#1F7A68", "#2F5FB0", "#A64B32", "#E2B23C"];

/** Strings of cut paper flags, like the ones on the restaurant's ceiling. */
export function Garland({ className = "" }: { className?: string }) {
  const swag = 800, n = 7;
  const y = (x: number) => 6 + 42 * Math.sin((Math.PI * (x % swag)) / swag);
  const flags = [0, 1].flatMap((s) => Array.from({ length: n }, (_, i) => {
    const x = s * swag + (swag / n) * (i + 0.5);
    const tilt = Math.atan((42 * Math.PI / swag) * Math.cos((Math.PI * (x % swag)) / swag)) * (180 / Math.PI);
    return { x, y: y(x), tilt, k: s * n + i };
  }));
  return (
    <svg viewBox="0 0 1600 175" preserveAspectRatio="xMidYMin slice" aria-hidden="true" className={`pointer-events-none block w-full ${className}`}>
      <path d={[0, 1].map((s) => `M${s * swag} 6Q${s * swag + swap(swag)} 90 ${(s + 1) * swag} 6`).join("")} fill="none" stroke="#F5E6BB" strokeWidth="2.5" />
      {flags.map((f) => (
        <g key={f.k} transform={`translate(${f.x} ${f.y}) rotate(${f.tilt})`}>
          <g className="flag" style={{ animationDelay: `${-(f.k * 0.7) % 5}s` }}>
            <path transform="translate(-46 0) scale(.92)" fillRule="evenodd" fill={colors[f.k % colors.length]} d={sheet + top + fringe + designs[f.k % 3]} />
          </g>
        </g>
      ))}
    </svg>
  );
}
const swap = (w: number) => w / 2;

import { FlagPauser } from "./FlagPauser";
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

/**
 * Strings of cut paper flags, like the ones on the restaurant's ceiling.
 * Each flag is its own HTML layer so the graphics card can move it without
 * redrawing the page; <FlagPauser> stops them when they are off screen.
 */
export function Garland({ className = "" }: { className?: string }) {
  const swag = 800, n = 7, W = 1600, H = 175;
  const flags = [0, 1].flatMap((s) => Array.from({ length: n }, (_, i) => {
    const x = s * swag + (swag / n) * (i + 0.5);
    const a = (Math.PI * (x % swag)) / swag;
    return { x, y: 6 + 42 * Math.sin(a), tilt: Math.atan(((42 * Math.PI) / swag) * Math.cos(a)) * (180 / Math.PI), k: s * n + i };
  }));
  return (
    <FlagPauser className={`pointer-events-none relative w-full overflow-x-clip ${className}`}>
      <div className="absolute top-0 left-1/2 h-full -translate-x-1/2" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full">
          <path d="M0 6Q400 90 800 6M800 6Q1200 90 1600 6" fill="none" stroke="#F5E6BB" strokeWidth="2.5" />
        </svg>
        {flags.map((f) => (
          <div key={f.k} className="absolute" style={{ left: `${((f.x - 46) / W) * 100}%`, top: `${(f.y / H) * 100}%`, width: `${(92 / W) * 100}%`, transform: `rotate(${f.tilt.toFixed(2)}deg)`, transformOrigin: "50% 0" }}>
            <svg viewBox="0 0 100 124" className="flag block w-full" style={{ animationDelay: `${(-(f.k * 0.7) % 5).toFixed(1)}s` }}>
              <path fillRule="evenodd" fill={colors[f.k % colors.length]} d={sheet + top + fringe + designs[f.k % 3]} />
            </svg>
          </div>
        ))}
      </div>
    </FlagPauser>
  );
}

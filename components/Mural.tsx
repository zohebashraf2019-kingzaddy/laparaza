import { petal, ring, dot } from "@/lib/folk";

const pink = "#E8588F", orange = "#F0922B", mint = "#6FC3AE", blue = "#7FA6E0", chalk = "#FFF3D6", yellow = "#E9BE4D";

function Agave({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const blades = [-168, -150, -130, -110, -90, -70, -50, -30, -12];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {blades.map((d, i) => {
        const len = 128 - Math.abs(i - 4) * 5;
        return (
          <g key={d} fill="none" strokeWidth="3.4" strokeLinejoin="round">
            <path d={petal(0, 0, len, 15, d)} stroke={i % 2 ? pink : mint} />
            <path d={petal(0, 0, len * 0.7, 6, d)} stroke={i % 2 ? chalk : blue} strokeWidth="2.4" />
          </g>
        );
      })}
    </g>
  );
}
function Flower({ x, y, s = 1, c = orange, c2 = pink, n = 9 }: { x: number; y: number; s?: number; c?: string; c2?: string; n?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={ring(0, 0, n, 15, 44, 13)} fill={c} />
      <path d={ring(0, 0, n, 19, 25, 4)} fill="#1A130E" />
      <path d={ring(0, 0, n, 13, 14, 5, 180 / n)} fill={c2} />
      <path d={dot(0, 0, 11)} fill={yellow} />
      <path d={dot(0, 0, 4.5)} fill="#1A130E" />
    </g>
  );
}
function Sprig({ x, y, flip = 1, s = 1, c = mint }: { x: number; y: number; flip?: number; s?: number; c?: string }) {
  const at = [0.2, 0.4, 0.6, 0.8].map((t) => [t * 120, -90 * t * t]);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip * s} ${s})`}>
      <path d="M0 0Q70 -8 122 -94" fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" />
      {at.map(([a, b], i) => (
        <g key={i} fill={c}><path d={petal(a, b, 34, 9, -100 + i * 6)} /><path d={petal(a, b, 34, 9, -8 - i * 8)} /></g>
      ))}
      <path d={petal(122, -94, 28, 9, -70)} fill={chalk} />
    </g>
  );
}

/** Growing border inspired by folk flowers and agaves; original drawing, not a copy of the wall. */
export function MuralBorder({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1600 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={`pointer-events-none block w-full ${flip ? "-scale-y-100" : ""} ${className}`}>
      <Agave x={170} y={204} s={1.1} />
      <Sprig x={330} y={204} s={1.2} /><Flower x={345} y={122} s={1.1} />
      <Sprig x={360} y={204} flip={-1} s={0.7} c={blue} />
      <Agave x={600} y={204} s={0.8} />
      <Sprig x={790} y={204} s={1.15} c={pink} /><Sprig x={810} y={204} flip={-1} s={1.15} c={pink} />
      <Flower x={800} y={104} s={1.35} c={pink} c2={orange} n={11} />
      <Agave x={1010} y={204} s={0.8} />
      <Sprig x={1255} y={204} flip={-1} s={1.2} /><Flower x={1240} y={122} s={1.1} c="#5E8FD8" c2={chalk} />
      <Sprig x={1225} y={204} s={0.7} c={yellow} />
      <Agave x={1430} y={204} s={1.1} />
    </svg>
  );
}
export function Bloom({ className = "", color = orange, inner = pink }: { className?: string; color?: string; inner?: string }) {
  return <svg viewBox="-62 -62 124 124" aria-hidden="true" className={className}><Flower x={0} y={0} c={color} c2={inner} /></svg>;
}

import { RenderingCover } from "./rendering-cover";
import { Cube } from "./cube";

function Terminal({ x, y, angle, color }: { x: number; y: number; angle: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x="-80" y="-52" width="180" height="124" rx="12" fill="currentColor" />
      <rect x="-90" y="-62" width="180" height="124" rx="12" fill={color} />
      <path d="M-89 -33H89" />
      <path d="M-72 -47h1m12 0h1m12 0h1M-57 -8l22 21 -22 20M-14 34h48" strokeWidth="8" />
    </g>
  );
}

function Chess() {
  return (
    <>
      <g transform="matrix(1 .22 -.9 .43 -12 76)" stroke="none">
        {Array.from({ length: 64 }, (_, i) => (
          <rect key={i} x={((i % 8) - 4) * 29} y={(Math.floor(i / 8) - 4) * 29}
            width="30" height="30" fill={(i + Math.floor(i / 8)) % 2 ? "currentColor" : "#fff6df"} />
        ))}
      </g>
      <path fill="currentColor" d="M-62 88Q-53 1 18 -30L-30 -3 -59 -9 -91 5 -104 -22 -54 -89 -56 -129 -22 -110Q86 -115 71 87Z" />
      <path stroke="#fff6df" d="M-54 -59l14 -4M6 -91Q63 -72 50 49" />
      <path fill="#fff6df" d="M-69 66H73l13 28H-82Z" />
    </>
  );
}

function Stack() {
  return (
    <>
      {[60, 0, -60].map((y, i) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path fill="currentColor" d="M-114 0v25L0 78l114 -53V0Z" />
          <path fill={["#ff572e", "#ffcd42", "#fff9e9"][i]} d="M0 -54 114 0 0 54 -114 0Z" />
          <path stroke="#fff" d="M72 33h1m11 -5h1m11 -5h1" />
        </g>
      ))}
    </>
  );
}

const covers: Record<string, { color: string; graphic: React.ReactNode }> = {
  "Rubiks-Cube-Solver": { color: "#ffbc55", graphic: <g transform="rotate(12) scale(1.18)"><Cube /></g> },
  "Hack-Off": { color: "#b9b4ff", graphic: <>
    <Terminal x={-86} y={-39} angle={-10} color="#fff9e9" />
    <Terminal x={86} y={39} angle={10} color="#aafa89" />
    <path fill="#ffcc42" d="M32 -123 -57 8H-9L-36 114 56 -14H11Z" />
  </> },
  "Chess-Cypher": { color: "#ff8059", graphic: <Chess /> },
  "Compiler-REST-API": { color: "#96bafa", graphic: <>
    <g transform="scale(1.53)"><Terminal x={-7} y={-10} angle={-6} color="#fff9e9" /></g>
    <path fill="#ff572e" d="M53 21 176 70 130 84 161 132 127 151 99 102 70 135Z" />
  </> },
  "NTUOSS-BackendWorkshop": { color: "#efadca", graphic: <Stack /> },
};

const defaultCover = {
  color: "#a9c5dc",
  graphic: (
    <g transform="rotate(-8)">
      <path fill="currentColor" d="M-117 -75H-27L0 -47H131V111H-117Z" />
      <path fill="#ffb037" d="M-128 -88H-38L-11 -60H120V99H-128Z" />
      <rect x="-91" y="-105" width="178" height="152" rx="9" fill="#fff9e9" transform="rotate(12)" />
      <path fill="#ffda68" d="M-128 99L-106 -23H143L120 99Z" />
      <path d="M-26 16L-49 36L-26 56M55 16L78 36L55 56M26 6L3 66" strokeWidth="10" />
    </g>
  ),
};

export function projectCover(title: string) {
  if (title === "3D-Rendering-Tk") return <RenderingCover />;
  const cover = Object.hasOwn(covers, title) ? covers[title] : defaultCover;
  return (
    <div className="poster" style={{ backgroundColor: cover.color }} aria-hidden="true">
      <svg viewBox="-297 -180 594 360" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <ellipse rx="238" ry="77" transform="rotate(-19)" strokeWidth="1.5" />
        <path fill="currentColor" stroke="none" d="M-188 -117q3 29 28 31 -25 2 -28 31 -3 -29 -28 -31 25 -2 28 -31M192 42q3 24 24 26 -21 2 -24 26 -3 -24 -24 -26 21 -2 24 -26" />
        <g className="graphic">{cover.graphic}</g>
      </svg>
    </div>
  );
}

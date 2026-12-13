type Point = [number, number, number];
const segments = 24;
const sides = 10;
const tau = 2 * Math.PI;

// Sample a ring in 3D, then reuse its vertices for every view.
const vertices = Array.from({ length: segments * sides }, (_, index): Point => {
  const u = Math.floor(index / sides) * tau / segments;
  const v = (index % sides) * tau / sides;
  const radius = 92 + 43 * Math.cos(v);
  return [radius * Math.cos(u), radius * Math.sin(u), 43 * Math.sin(v)];
});

const faces = vertices.map((_, i) => {
  const next = (i + 1) % sides === 0 ? i + 1 - sides : i + 1;
  return [i, (i + sides) % vertices.length, (next + sides) % vertices.length, next];
});

function renderMesh(yaw: number, pitch: number) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const cx = Math.cos(pitch), sx = Math.sin(pitch);
  const points = vertices.map(([x, y, z]) => {
    const depth = z * cy - x * sy;
    const rz = y * sx + depth * cx;
    const perspective = 520 / (520 - rz);
    return { x: (x * cy + z * sy) * perspective, y: (y * cx - depth * sx) * perspective, z: rz };
  });

  // Draw distant faces first so the front of the ring hides the rear grid.
  return faces.map((face, index) => {
    const corners = face.map(i => points[i]);
    const depth = corners.reduce((sum, point) => sum + point.z, 0) / 4;
    const shade = 52 + depth * .13 - corners[0].y * .045;
    const coords = corners.map(p => p.x.toFixed(2) + "," + p.y.toFixed(2)).join(" ");
    return { index, depth, coords, shade };
  }).sort((a, b) => a.depth - b.depth);
}

const mesh = renderMesh(.58, .76);

export function RenderingCover() {
  return (
    <div className="poster rendering-cover">
      <svg viewBox="-297 -180 594 360" aria-hidden="true" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse rx="230" ry="79" transform="rotate(-19)" strokeDasharray="6 7" />
        <path fill="currentColor" d="M-174 -113q3 23 24 25 -21 2 -24 25 -3 -23 -24 -25 21 -2 24 -25M192 32q2 19 18 21 -16 2 -18 21 -2 -19 -18 -21 16 -2 18 -21" />
        <g transform="translate(-222 73)" strokeWidth="3">
          <path d="M0 0V-46m-5 7 5 -7 5 7M0 0l40 15m-8 2 8 -2 -5 -7M0 0l-28 21m2 -8 -2 8 9 1" />
          <circle r="5" fill="#fff9e9" />
          <g fontSize="15" fontWeight="800" fill="currentColor" stroke="none">
            <text x="46" y="21">X</text><text x="-5" y="-54">Y</text><text x="-43" y="34">Z</text>
          </g>
        </g>
        <g transform="translate(0 -9)" strokeWidth="2.1">
          <g className="graphic">
            {mesh.map(({ index, coords, shade }) => (
              <polygon key={index} points={coords} fill={`hsl(43 100% ${shade.toFixed(1)}%)`} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}

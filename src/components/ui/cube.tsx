const palette = ["#ff5528", "#ffce44", "#fff9e9", "#3878df", "#32b687"];

export function Cube() {
  const faces = [
    ["matrix(1 .52 -1 .52 0 -100)", "112141310"],
    ["matrix(1 .52 0 1 -100 -48)", "023001004"],
    ["matrix(1 -.52 0 1 0 4)", "234332311"],
  ];
  return (
    <g stroke="#1c1b18" strokeWidth="6" strokeLinejoin="round">
      {faces.map(([transform, colors]) => (
        <g key={transform} transform={transform}>
          <rect width="100" height="100" fill="#1c1b18" />
          {Array.from(colors, (color, i) => (
            <rect key={i} x={(i % 3) * 100 / 3} y={Math.floor(i / 3) * 100 / 3}
              width={100 / 3} height={100 / 3} rx="6" fill={palette[Number(color)]} />
          ))}
        </g>
      ))}
    </g>
  );
}

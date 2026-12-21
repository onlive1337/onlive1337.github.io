import type { CSSProperties } from 'react';

const DOT_COORDS: ReadonlyArray<[number, number]> = [
  // Interior 3x3
  [24, 24],
  [48, 24],
  [72, 24],
  [24, 48],
  [48, 48],
  [72, 48],
  [24, 72],
  [48, 72],
  [72, 72],
  // Top & bottom edge pairs (unclipped across tile seam)
  [24, 0],
  [48, 0],
  [72, 0],
  [24, 96],
  [48, 96],
  [72, 96],
  // Left & right edge pairs (unclipped across tile seam)
  [0, 24],
  [0, 48],
  [0, 72],
  [96, 24],
  [96, 48],
  [96, 72],
];

const ambientLightingStyle: CSSProperties = {
  backgroundImage: [
    'radial-gradient(ellipse 80% 48% at 50% -8%, color-mix(in srgb, var(--app-fg) 6.5%, transparent), transparent 70%)',
    'radial-gradient(ellipse 50% 42% at 88% 92%, color-mix(in srgb, var(--app-fg) 3.5%, transparent), transparent 72%)',
  ].join(', '),
};

const gridMaskStyle: CSSProperties = {
  maskImage:
    'radial-gradient(ellipse 88% 78% at 50% 38%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.58) 55%, rgba(0,0,0,0.14) 100%)',
  WebkitMaskImage:
    'radial-gradient(ellipse 88% 78% at 50% 38%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.58) 55%, rgba(0,0,0,0.14) 100%)',
};

const grainDataUri =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const grainStyle: CSSProperties = {
  backgroundImage: grainDataUri,
  backgroundRepeat: 'repeat',
  backgroundSize: '180px 180px',
};

export function Background() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none print:hidden"
    >
      {/* Layer 1: Soft ambient zenith & corner studio lighting */}
      <div className="absolute inset-0" style={ambientLightingStyle} />

      {/* Layer 2: Sculpted architectural telemetry grid with radial falloff */}
      <svg
        className="absolute inset-0 h-full w-full text-fg opacity-[0.18] dark:opacity-[0.20]"
        style={gridMaskStyle}
      >
        <defs>
          <pattern
            id="telemetry-grid-pattern"
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            {/* Major structural hairlines */}
            <path
              d="M 96 0 L 0 0 0 96"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.22"
            />

            {/* 24px dot matrix */}
            {DOT_COORDS.map(([cx, cy]) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r="1.1"
                fill="currentColor"
                fillOpacity="0.62"
              />
            ))}

            {/* Registration '+' crosshairs split cleanly across the 4 tile corners */}
            <path
              d="M 0 0 H 4 M 0 0 V 4 M 96 0 H 92 M 96 0 V 4 M 0 96 H 4 M 0 96 V 92 M 96 96 H 92 M 96 96 V 92"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.95"
              strokeLinecap="square"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#telemetry-grid-pattern)" />
      </svg>

      {/* Layer 3: Geometric telemetry arcs framing the canvas diagonally */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full text-fg opacity-[0.09] dark:opacity-[0.11]"
        fill="none"
        stroke="currentColor"
      >
        {/* Top-right orbital cluster */}
        <g>
          <circle cx="1290" cy="110" r="250" strokeWidth="1" strokeOpacity="0.7" />
          <circle
            cx="1290"
            cy="110"
            r="410"
            strokeWidth="1"
            strokeDasharray="4 9"
            strokeOpacity="0.85"
          />
          <circle cx="1290" cy="110" r="610" strokeWidth="1" strokeOpacity="0.45" />
          <line
            x1="1098.5"
            y1="270.7"
            x2="822.7"
            y2="502.1"
            strokeWidth="1"
            strokeDasharray="2 6"
            strokeOpacity="0.45"
          />
          <circle
            cx="975.9"
            cy="373.5"
            r="3.5"
            fill="var(--app-bg)"
            strokeWidth="1.25"
            strokeOpacity="0.9"
          />
        </g>

        {/* Bottom-left orbital cluster */}
        <g>
          <circle
            cx="130"
            cy="810"
            r="290"
            strokeWidth="1"
            strokeDasharray="3 9"
            strokeOpacity="0.75"
          />
          <circle cx="130" cy="810" r="470" strokeWidth="1" strokeOpacity="0.5" />
          <line
            x1="287.6"
            y1="686.9"
            x2="500.4"
            y2="520.6"
            strokeWidth="1"
            strokeDasharray="2 6"
            strokeOpacity="0.45"
          />
          <circle
            cx="358.5"
            cy="631.4"
            r="3.5"
            fill="var(--app-bg)"
            strokeWidth="1.25"
            strokeOpacity="0.9"
          />
        </g>
      </svg>

      {/* Layer 4: Ultra-fine matte film grain to prevent gradient banding */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]" style={grainStyle} />
    </div>
  );
}

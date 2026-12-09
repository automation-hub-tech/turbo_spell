const ink = '#1a1208';

export function TurboMark({ size = 74 }: { size?: number }) {
  const squares = [];
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      squares.push(
        <rect
          key={`${row}-${col}`}
          x={22 + col * 6}
          y={14 + row * 6}
          width="6"
          height="6"
          fill={(row + col) % 2 === 0 ? ink : '#fff'}
        />,
      );
    }
  }
  return (
    <svg className="turbo-mark" width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="37" fill={ink} />
      <circle cx="40" cy="40" r="33" fill="#ffd000" />
      <rect x="16" y="14" width="4" height="24" rx="1.2" fill={ink} />
      {squares}
      <path d="M22 58a18 18 0 0 1 36 0" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
      <path d="M40 58 L55 42" stroke="#e10600" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="40" cy="58" r="4.5" fill="#e10600" stroke={ink} strokeWidth="2" />
    </svg>
  );
}

export function CoinIcon({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#ffd000" stroke={ink} strokeWidth="4" />
      <circle cx="32" cy="32" r="20" fill="none" stroke="#e10600" strokeWidth="3" />
      <polygon
        points="32,16 36.2,26.2 47,26.8 38.6,33.6 41.4,44 32,37.8 22.6,44 25.4,33.6 17,26.8 27.8,26.2"
        fill="#e10600"
      />
    </svg>
  );
}

function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill="#1a1208" />
      <circle cx={cx} cy={cy} r={r * 0.46} fill="#ff9a1a" />
    </>
  );
}

export function RaceCar({ driver }: { driver: 'darren' | 'jasper' }) {
  if (driver === 'darren') {
    return (
      <svg className="race-car" viewBox="0 0 320 160" role="img" aria-label="Darren 的藍色開放式賽車">
        <ellipse cx="160" cy="148" rx="108" ry="7" fill="#1a1208" opacity="0.1" />
        <path
          fill="#2f80ed"
          stroke="#1a1208"
          strokeWidth="8"
          strokeLinejoin="round"
          d="M70 108 C70 86 108 74 146 76 L176 78 C204 74 230 84 268 94 C286 100 292 110 286 118 L250 122 L112 122 C88 122 70 116 70 108 Z"
        />
        <path
          d="M132 82 C132 52 184 50 186 84"
          fill="none"
          stroke="#1a1208"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path fill="#16325c" d="M142 84 C146 68 172 66 176 84 L164 96 L146 96 Z" />
        <path
          fill="#2f80ed"
          stroke="#1a1208"
          strokeWidth="7"
          strokeLinejoin="round"
          d="M36 62 H62 V74 H52 V104 H40 V74 H36 Z"
        />
        <path fill="#2f80ed" stroke="#1a1208" strokeWidth="6" d="M52 78 H78 V90 H52 Z" />
        <path fill="#2f80ed" stroke="#1a1208" strokeWidth="6" d="M258 114 H304 V124 H258 Z" />
        <Wheel cx={96} cy={116} r={28} />
        <Wheel cx={232} cy={116} r={24} />
      </svg>
    );
  }
  return (
    <svg className="race-car" viewBox="0 0 320 160" role="img" aria-label="Jasper 的橙色跑車">
      <ellipse cx="160" cy="148" rx="112" ry="7" fill="#1a1208" opacity="0.1" />
      <path
        fill="#ff7a18"
        stroke="#1a1208"
        strokeWidth="8"
        strokeLinejoin="round"
        d="M52 116 C40 116 34 100 48 90 L86 82 C112 68 146 46 188 44 C230 42 266 58 292 80 C306 92 308 110 296 118 L78 118 Z"
      />
      <path
        fill="#d7eefc"
        stroke="#1a1208"
        strokeWidth="6"
        strokeLinejoin="round"
        d="M168 58 C198 52 236 64 248 82 L218 92 C196 78 172 74 158 80 Z"
      />
      <path fill="#ff7a18" stroke="#1a1208" strokeWidth="7" strokeLinejoin="round" d="M46 58 H92 L100 78 H40 Z" />
      <path d="M108 100 H248" stroke="#fff4e0" strokeWidth="9" strokeLinecap="round" />
      <circle cx="286" cy="96" r="7" fill="#ffe14a" stroke="#1a1208" strokeWidth="4" />
      <circle cx="58" cy="98" r="6" fill="#ff5a4a" stroke="#1a1208" strokeWidth="4" />
      <Wheel cx={96} cy={116} r={24} />
      <Wheel cx={236} cy={116} r={24} />
    </svg>
  );
}

export function PitHelmet() {
  return (
    <svg className="race-car" viewBox="0 0 280 150" aria-hidden="true">
      <ellipse cx="140" cy="128" rx="90" ry="12" fill="#f3d48a" />
      <path
        d="M70 92 a70 58 0 0 1 140 0 v24 H70 Z"
        fill="#ffd000"
        stroke={ink}
        strokeWidth="5"
      />
      <path d="M78 96 h124 v20 H78 Z" fill="#1a1208" />
      <rect x="118" y="70" width="44" height="18" rx="4" fill="#e10600" stroke={ink} strokeWidth="4" />
      <circle cx="104" cy="78" r="8" fill="#fff" stroke={ink} strokeWidth="3" />
      <path d="M40 118 h36 M204 118 h36" stroke={ink} strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

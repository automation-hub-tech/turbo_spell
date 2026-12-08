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

export function RaceCar({ driver }: { driver: 'darren' | 'jasper' }) {
  const papaya = driver === 'darren';
  const body = papaya ? '#ff8000' : '#e7edf2';
  const accent = papaya ? '#1a1208' : '#14b8a6';
  const rim = papaya ? '#ffd000' : '#14b8a6';
  const number = papaya ? '1' : '2';
  return (
    <svg className="race-car" viewBox="0 0 320 150" role="img" aria-label={papaya ? 'Darren 的橙色賽車' : 'Jasper 的銀色賽車'}>
      <ellipse cx="160" cy="132" rx="118" ry="8" fill="#1a1208" opacity="0.12" />
      <path
        d="M46 112
           C48 96 62 86 88 82
           C108 66 132 52 162 48
           L214 48
           C238 50 256 64 268 80
           L292 88
           C308 94 310 108 296 114
           L58 116
           C46 116 42 114 46 112 Z"
        fill={body}
        stroke={ink}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M132 78
           L156 58
           L210 58
           L232 82
           L140 86 Z"
        fill="#e8f7ff"
        stroke={ink}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="108" cy="112" r="20" fill="#1a1208" stroke={ink} strokeWidth="4" />
      <circle cx="108" cy="112" r="8" fill={rim} stroke={ink} strokeWidth="3" />
      <circle cx="230" cy="112" r="20" fill="#1a1208" stroke={ink} strokeWidth="4" />
      <circle cx="230" cy="112" r="8" fill={rim} stroke={ink} strokeWidth="3" />
      <path d="M124 100 H248" stroke={accent} strokeWidth="7" strokeLinecap="round" />
      <circle cx="292" cy="100" r="6" fill="#fff6c2" stroke={ink} strokeWidth="3" />
      <circle cx="176" cy="100" r="12" fill="#fff" stroke={ink} strokeWidth="3" />
      <text
        x="176"
        y="105"
        textAnchor="middle"
        fontSize="16"
        fontWeight="700"
        fill={ink}
        fontFamily="Fredoka, sans-serif"
      >
        {number}
      </text>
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

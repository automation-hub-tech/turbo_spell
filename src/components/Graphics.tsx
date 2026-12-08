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
  const fillId = papaya ? 'car-papaya' : 'car-silver';
  const accent = papaya ? '#1a1208' : '#14b8a6';
  const rim = papaya ? '#ffb000' : '#14b8a6';
  const number = papaya ? '1' : '2';
  return (
    <svg className="race-car" viewBox="0 0 328 162" role="img" aria-label={papaya ? 'Darren 的橙色賽車' : 'Jasper 的銀色賽車'}>
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          {papaya ? (
            <>
              <stop offset="0" stopColor="#ff9a33" />
              <stop offset="0.55" stopColor="#ff8000" />
              <stop offset="1" stopColor="#e25e00" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#f5f8fb" />
              <stop offset="0.42" stopColor="#d5dee6" />
              <stop offset="1" stopColor="#8f9eac" />
            </>
          )}
        </linearGradient>
      </defs>
      <ellipse cx="168" cy="146" rx="122" ry="6" fill="#1a1208" opacity="0.14" />
      <path
        d="M52 132
           L26 134
           L22 50
           L86 44
           L88 58
           L32 64
           L34 104
           C60 92 90 86 116 96
           C130 104 140 116 156 118
           C170 108 192 98 216 106
           C236 114 254 108 268 100
           L262 120
           L314 116
           L316 130
           L252 126
           L196 130
           L112 134
           L64 132 Z"
        fill={`url(#${fillId})`}
        stroke={ink}
        strokeWidth="5"
        strokeLinejoin="miter"
        strokeMiterlimit="2.5"
      />
      <circle cx="114" cy="114" r="24" fill="#1a1208" stroke={ink} strokeWidth="4" />
      <circle cx="114" cy="114" r="9" fill={rim} stroke={ink} strokeWidth="3" />
      <circle cx="228" cy="116" r="17" fill="#1a1208" stroke={ink} strokeWidth="4" />
      <circle cx="228" cy="116" r="6.5" fill={rim} stroke={ink} strokeWidth="3" />
      <path d="M148 120 C174 112 198 114 216 122" fill="none" stroke={accent} strokeWidth="8" strokeLinecap="round" />
      <circle cx="184" cy="122" r="12" fill="#fff" stroke={ink} strokeWidth="3" />
      <text
        x="184"
        y="127"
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

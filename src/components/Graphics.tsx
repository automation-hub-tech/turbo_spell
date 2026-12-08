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
  const checks = [];
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      checks.push(
        <rect
          key={`${row}-${col}`}
          x={6 + col * 9}
          y={8 + row * 9}
          width="8"
          height="8"
          fill={(row + col) % 2 === 0 ? ink : '#fff'}
          stroke={ink}
          strokeWidth="0.6"
        />,
      );
    }
  }
  return (
    <svg className="race-car" viewBox="0 0 360 168" role="img" aria-label={papaya ? 'Darren 的橙色賽車' : 'Jasper 的銀色賽車'}>
      <ellipse cx="196" cy="152" rx="120" ry="7" fill="#1a1208" opacity="0.12" />
      <path d="M4 118 H62" stroke={ink} strokeWidth="5" strokeLinecap="round" opacity="0.4" />
      <path d="M14 132 H54" stroke={ink} strokeWidth="5" strokeLinecap="round" opacity="0.3" />
      <path d="M2 146 H42" stroke={ink} strokeWidth="5" strokeLinecap="round" opacity="0.22" />
      <path d="M15 44 V78" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <g>{checks}</g>
      <path
        d="M104 126
           C96 110 104 94 124 88
           L132 84
           L124 68
           L96 64
           L96 52
           L136 56
           L142 80
           C160 62 178 48 206 46
           L258 46
           C284 48 304 66 318 84
           L344 92
           C358 98 356 116 338 122
           L116 126
           C106 126 100 126 104 126 Z"
        fill={body}
        stroke={ink}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M176 78
           L196 56
           L254 56
           L276 84
           L186 88 Z"
        fill="#e7f6ff"
        stroke={ink}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="156" cy="124" r="26" fill="#1a1208" stroke={ink} strokeWidth="4" />
      <circle cx="156" cy="124" r="10" fill={rim} stroke={ink} strokeWidth="3" />
      <circle cx="286" cy="124" r="26" fill="#1a1208" stroke={ink} strokeWidth="4" />
      <circle cx="286" cy="124" r="10" fill={rim} stroke={ink} strokeWidth="3" />
      {papaya ? (
        <>
          <path d="M168 102 H332" stroke={accent} strokeWidth="5" strokeLinecap="round" />
          <path d="M168 112 H324" stroke={accent} strokeWidth="5" strokeLinecap="round" />
        </>
      ) : (
        <path d="M168 106 H328" stroke={accent} strokeWidth="8" strokeLinecap="round" />
      )}
      <circle cx="334" cy="106" r="7" fill="#fff6c2" stroke={ink} strokeWidth="3" />
      <circle cx="214" cy="104" r="13" fill="#fff" stroke={ink} strokeWidth="3" />
      <text
        x="214"
        y="109"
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

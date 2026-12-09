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
  const darren = driver === 'darren';
  const body = darren ? '#2f80ed' : '#ff7a18';
  return (
    <svg
      className="race-car"
      viewBox="16 12 288 136"
      role="img"
      aria-label={darren ? 'Darren 的藍色卡通車' : 'Jasper 的橙色卡通車'}
    >
      <ellipse cx="160" cy="142" rx="100" ry="6" fill="#1a1208" opacity="0.1" />
      <path
        fill={body}
        stroke="#1a1208"
        strokeWidth="8"
        strokeLinejoin="round"
        d="M58 108 H246 Q286 108 286 86 V78 Q286 64 262 62 H214 Q204 60 196 44 Q184 24 158 22 H122 Q96 22 84 44 Q76 60 66 62 H54 Q32 64 32 86 V94 Q32 108 58 108 Z"
      />
      <rect x="102" y="46" width="34" height="24" rx="6" fill="#e7f6ff" stroke="#1a1208" strokeWidth="5" />
      <rect x="146" y="46" width="34" height="24" rx="6" fill="#e7f6ff" stroke="#1a1208" strokeWidth="5" />
      <circle cx="268" cy="84" r="8" fill="#ffe14a" stroke="#1a1208" strokeWidth="4" />
      <circle cx="48" cy="86" r="7" fill="#ff5a4a" stroke="#1a1208" strokeWidth="4" />
      <circle cx="96" cy="116" r="22" fill="#1a1208" />
      <circle cx="96" cy="116" r="10" fill="#ff9a1a" />
      <circle cx="224" cy="116" r="22" fill="#1a1208" />
      <circle cx="224" cy="116" r="10" fill="#ff9a1a" />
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

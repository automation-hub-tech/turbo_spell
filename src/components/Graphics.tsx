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
  const body = darren ? '#e23b2f' : '#2f6bff';
  const hub = darren ? '#ffd000' : '#d7fff4';
  return (
    <svg className="race-car" viewBox="0 5 24 14.6" role="img" aria-label={darren ? 'Darren 的紅色小車' : 'Jasper 的藍色小車'}>
      <ellipse cx="12" cy="18.7" rx="9" ry="0.4" fill="#1a1208" opacity="0.12" />
      <circle cx="6" cy="16.15" r="2.35" fill="#1a1208" />
      <circle cx="18" cy="16.15" r="2.35" fill="#1a1208" />
      {/* Hatchback cabin and hood from Material Design Icons (Pictogrammers, Apache-2.0). */}
      <path fill={body} d="M16 6H6l-5 6v3h22v-3c0-1.11-.89-2-2-2h-2z" />
      <path fill="#e7f6ff" d="M6.5 7.5h4V10h-6z" />
      <path fill="#e7f6ff" d="M12 7.5h3.5l1.96 2.5H12z" />
      <circle cx="6" cy="16.15" r="1.05" fill={hub} />
      <circle cx="18" cy="16.15" r="1.05" fill={hub} />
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

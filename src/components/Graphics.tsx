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
  const body = papaya ? '#ff8000' : '#161616';
  const rim = papaya ? '#ffd000' : '#14b8a6';
  return (
    <svg className="race-car" viewBox="0 0 360 172" role="img" aria-label={papaya ? 'Darren 的橙色賽車' : 'Jasper 的黑綠色賽車'}>
      <ellipse cx="190" cy="162" rx="112" ry="6" fill="#1a1208" opacity="0.12" />
      <path
        d="M96 126
           L96 104
           L148 84
           C164 80 174 64 186 50
           C198 36 214 32 230 32
           L252 32
           C274 34 288 48 300 70
           L338 108
           C352 114 352 124 338 126
           Z"
        fill={body}
        stroke={ink}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M196 76
           C204 48 220 42 236 42
           L254 42
           C268 46 278 58 286 76
           Z"
        fill="#e7f6ff"
        stroke={ink}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {!papaya && <path d="M172 112 H248" stroke="#14b8a6" strokeWidth="8" strokeLinecap="round" />}
      <circle cx="132" cy="130" r="32" fill="#1a1208" stroke={ink} strokeWidth="4" />
      <circle cx="132" cy="130" r="12" fill={rim} stroke={ink} strokeWidth="3" />
      <circle cx="286" cy="130" r="32" fill="#1a1208" stroke={ink} strokeWidth="4" />
      <circle cx="286" cy="130" r="12" fill={rim} stroke={ink} strokeWidth="3" />
      <circle cx="328" cy="114" r="6" fill="#fff6c2" stroke={ink} strokeWidth="3" />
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
